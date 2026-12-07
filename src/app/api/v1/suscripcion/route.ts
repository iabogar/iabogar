import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { requireAuth } from "@/lib/middleware";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    if (auth instanceof NextResponse) {
      return auth;
    }

    const body = await req.json();
    const { plan_id } = body;

    if (!plan_id) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", message: "plan_id es requerido" },
        { status: 400 }
      );
    }

    const db = getDb();

    // Verificar que el plan existe
    const planResult = await db.execute({
      sql: "SELECT * FROM planes WHERE id = ? AND activo = 1",
      args: [plan_id],
    });

    if (planResult.rows.length === 0) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "Plan no encontrado" },
        { status: 404 }
      );
    }

    const plan = planResult.rows[0] as any;

    // Actualizar plan del abogado
    const fechaExpiracion = new Date();
    fechaExpiracion.setFullYear(fechaExpiracion.getFullYear() + 1);

    await db.execute({
      sql: `UPDATE abogados 
            SET plan_id = ?, fecha_expiracion = ?, expedientes_usados = 0, llamadas_ia_usadas = 0, fases_ia_usadas = 0
            WHERE id = ?`,
      args: [plan_id, fechaExpiracion.toISOString().split("T")[0], auth.id],
    });

    // Registrar pago
    const pagoId = uuidv4();
    await db.execute({
      sql: `INSERT INTO pagos (id, abogado_id, plan_id, monto, metodo_pago, estado, fecha_pago, fecha_expiracion)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        pagoId,
        auth.id,
        plan_id,
        plan.precio_mensual,
        "simulado",
        "completado",
        new Date().toISOString().split("T")[0],
        fechaExpiracion.toISOString().split("T")[0],
      ],
    });

    return NextResponse.json(
      {
        success: true,
        message: `Suscripción actualizada a ${plan.nombre}`,
        plan: {
          id: plan.id,
          nombre: plan.nombre,
          precio: plan.precio_mensual,
          fecha_expiracion: fechaExpiracion.toISOString().split("T")[0],
        },
      },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch (error: any) {
    console.error("Error en /suscripcion:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: error.message },
      { status: 500 }
    );
  }
}