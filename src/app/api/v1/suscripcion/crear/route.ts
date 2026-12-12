import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { verifyToken, getTokenFromHeader } from "@/lib/auth";
import { v4 as uuidv4 } from "uuid";
import { z } from "zod";

const crearSchema = z.object({
  plan: z.enum(["PRO", "EMPRESARIAL"], {
    message: "Plan debe ser PRO o EMPRESARIAL",
  }),
});

// Precios en centavos (Wompi trabaja en centavos)
const PRECIOS = {
  PRO: 5990000,         // $59.900 COP
  EMPRESARIAL: 17990000, // $179.900 COP
};

const DIAS_PLAN = {
  PRO: 30,
  EMPRESARIAL: 30,
};

const LIMITE_IA = {
  PRO: 100,
  EMPRESARIAL: 500,
};

export async function POST(req: NextRequest) {
  try {
    const token = getTokenFromHeader(req.headers.get("authorization"));

    if (!token) {
      return NextResponse.json(
        { error: "UNAUTHORIZED", message: "No autenticado" },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { error: "INVALID_TOKEN", message: "Token inválido" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const data = crearSchema.parse(body);

    const db = getDb();

    // Verificar que el abogado exista
    const abogadoResult = await db.execute({
      sql: "SELECT id, email, nombre FROM abogados WHERE id = ?",
      args: [decoded.id],
    });

    if (abogadoResult.rows.length === 0) {
      return NextResponse.json(
        { error: "USER_NOT_FOUND", message: "Usuario no encontrado" },
        { status: 404 }
      );
    }

    const abogado = abogadoResult.rows[0] as any;

    // Generar referencia única para Wompi
    const referencia = `IAB-${uuidv4().slice(0, 8).toUpperCase()}`;
    const suscripcionId = uuidv4();

    // Calcular fechas
    const fechaInicio = new Date();
    const fechaFin = new Date();
    fechaFin.setDate(fechaFin.getDate() + DIAS_PLAN[data.plan]);

    // 🆕 Crear suscripción en BD (estado: pendiente)
    await db.execute({
      sql: `INSERT INTO suscripciones 
            (id, abogado_id, plan, precio_cents, estado, wompi_reference, fecha_inicio, fecha_fin, created_at, updated_at)
            VALUES (?, ?, ?, ?, 'pendiente', ?, ?, ?, ?, ?)`,
      args: [
        suscripcionId,
        decoded.id,
        data.plan,
        PRECIOS[data.plan],
        referencia,
        fechaInicio.toISOString(),
        fechaFin.toISOString(),
        fechaInicio.toISOString(),
        fechaInicio.toISOString(),
      ],
    });

    // 🆕 Llamar a Wompi para crear la transacción
    const wompiRes = await fetch("https://api.wompi.co/v1/transactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.WOMPI_PRIVATE_KEY}`,
      },
      body: JSON.stringify({
        amount_in_cents: PRECIOS[data.plan],
        currency: "COP",
        customer_email: abogado.email,
        reference: referencia,
        redirect_url: `${process.env.NEXT_PUBLIC_APP_URL || "https://iabogar.vercel.app"}/planes?exito=1`,
        payment_method: {
          type: "CARD",
          installments: 1,
        },
      }),
    });

    const wompiData = await wompiRes.json();

    if (!wompiRes.ok || !wompiData.data) {
      console.error("Error creando transacción en Wompi:", wompiData);
      return NextResponse.json(
        { error: "WOMPI_ERROR", message: "Error al crear el pago en Wompi" },
        { status: 500 }
      );
    }

    // Actualizar suscripción con el ID de transacción de Wompi
    await db.execute({
      sql: "UPDATE suscripciones SET wompi_tx_id = ?, updated_at = ? WHERE id = ?",
      args: [wompiData.data.id, new Date().toISOString(), suscripcionId],
    });

    return NextResponse.json(
      {
        success: true,
        suscripcion: {
          id: suscripcionId,
          plan: data.plan,
          precio: PRECIOS[data.plan] / 100,
          referencia,
          estado: "pendiente",
        },
        checkout_url: wompiData.data.presigned_acceptance?.acceptance_url || 
                      `https://checkout.wompi.co/l/${wompiData.data.id}`,
        wompi_tx_id: wompiData.data.id,
      },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Error en crear suscripción:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Error al crear la suscripción" },
      { status: 500 }
    );
  }
}