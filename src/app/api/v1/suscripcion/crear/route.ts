import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { verifyToken, getTokenFromHeader } from "@/lib/auth";
import { v4 as uuidv4 } from "uuid";
import { z } from "zod";

const crearSchema = z.object({
  plan: z.string(),
});

// 🆕 Mapeo de IDs de BD a nombres internos y precios
const PLANES_CONFIG: Record<string, { nombre: string; precio_cents: number; dias: number; limite_ia: number }> = {
  PRO: { nombre: "PRO", precio_cents: 5990000, dias: 30, limite_ia: 100 },
  EMPRESARIAL: { nombre: "EMPRESARIAL", precio_cents: 17990000, dias: 30, limite_ia: 500 },
  pro: { nombre: "PRO", precio_cents: 4990000, dias: 30, limite_ia: 100 },
  premium: { nombre: "PREMIUM", precio_cents: 14990000, dias: 30, limite_ia: 500 },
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

    // 🆕 Validar que el plan exista en el mapeo
    const planConfig = PLANES_CONFIG[data.plan];
    if (!planConfig) {
      return NextResponse.json(
        { error: "INVALID_PLAN", message: `Plan '${data.plan}' no válido. Planes disponibles: PRO, EMPRESARIAL, pro, premium` },
        { status: 400 }
      );
    }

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
    fechaFin.setDate(fechaFin.getDate() + planConfig.dias);

    // Crear suscripción en BD (estado: pendiente)
    await db.execute({
      sql: `INSERT INTO suscripciones 
            (id, abogado_id, plan, precio_cents, estado, wompi_reference, fecha_inicio, fecha_fin, created_at, updated_at)
            VALUES (?, ?, ?, ?, 'pendiente', ?, ?, ?, ?, ?)`,
      args: [
        suscripcionId,
        decoded.id,
        planConfig.nombre,
        planConfig.precio_cents,
        referencia,
        fechaInicio.toISOString(),
        fechaFin.toISOString(),
        fechaInicio.toISOString(),
        fechaInicio.toISOString(),
      ],
    });

    // Llamar a Wompi para crear la transacción
    const wompiRes = await fetch("https://api.wompi.co/v1/transactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.WOMPI_PRIVATE_KEY}`,
      },
      body: JSON.stringify({
        amount_in_cents: planConfig.precio_cents,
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
      console.error("❌ Error Wompi:", {
        status: wompiRes.status,
        statusText: wompiRes.statusText,
        body: wompiData,
        amount: planConfig.precio_cents,
        email: abogado.email,
        reference: referencia,
        keyLength: process.env.WOMPI_PRIVATE_KEY?.length || 0,
      });
      return NextResponse.json(
        {
          error: "WOMPI_ERROR",
          message: "Error al crear el pago en Wompi",
          detail: wompiData?.error_message || wompiData?.message || JSON.stringify(wompiData).substring(0, 200),
        },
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
          plan: planConfig.nombre,
          precio: planConfig.precio_cents / 100,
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