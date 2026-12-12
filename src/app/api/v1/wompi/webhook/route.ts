import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 🆕 Validar que venga de Wompi (usando Events Secret)
    const eventsSecret = process.env.WOMPI_EVENTS_SECRET;
    if (eventsSecret) {
      const signature = req.headers.get("x-signature");
      if (signature) {
        const payload = JSON.stringify(body);
        const hmac = crypto.createHmac("sha256", eventsSecret);
        hmac.update(payload);
        const expectedSignature = hmac.digest("hex");
        
        if (signature !== expectedSignature) {
          console.error("⚠️ Firma de webhook inválida");
          return NextResponse.json({ error: "INVALID_SIGNATURE" }, { status: 401 });
        }
      }
    }

    // 🆕 Manejar diferentes tipos de eventos
    const evento = body.event;
    const data = body.data;

    console.log("📨 Webhook de Wompi recibido:", evento, data?.id);

    // Solo procesar actualizaciones de transacciones
    if (evento !== "transaction.updated") {
      return NextResponse.json({ success: true, message: "Evento ignorado" });
    }

    const db = getDb();

    // Buscar la suscripción por referencia de Wompi
    const referencia = data.reference;
    const suscripcionResult = await db.execute({
      sql: "SELECT * FROM suscripciones WHERE wompi_reference = ?",
      args: [referencia],
    });

    if (suscripcionResult.rows.length === 0) {
      console.warn("⚠️ Suscripción no encontrada para referencia:", referencia);
      return NextResponse.json({ success: true, message: "Suscripción no encontrada" });
    }

    const suscripcion = suscripcionResult.rows[0] as any;

    // 🆕 Si el pago fue aprobado
    if (data.status === "APPROVED") {
      const plan = suscripcion.plan;
      const limiteIA = plan === "EMPRESARIAL" ? 500 : 100;

      // Actualizar suscripción
      await db.execute({
        sql: `UPDATE suscripciones 
              SET estado = 'activa', 
                  metodo_pago = ?, 
                  updated_at = ?
              WHERE id = ?`,
        args: [data.payment_method?.type || "CARD", new Date().toISOString(), suscripcion.id],
      });

      // 🆕 Actualizar el plan del abogado
      await db.execute({
        sql: `UPDATE abogados 
              SET plan_id = ?, 
                  plan_trial = 0, 
                  trial_ends_at = ?, 
                  consultas_ia_limite = ?, 
                  consultas_ia_usadas = 0,
                  periodo_inicio = ?,
                  updated_at = ?
              WHERE id = ?`,
        args: [
          plan,
          suscripcion.fecha_fin,
          limiteIA,
          suscripcion.fecha_inicio,
          new Date().toISOString(),
          suscripcion.abogado_id,
        ],
      });

      console.log(`✅ Pago aprobado: ${referencia} → Plan ${plan} activado`);

      return NextResponse.json({ success: true, message: "Suscripción activada" });
    }

    // 🆕 Si el pago fue rechazado
    if (data.status === "REJECTED") {
      await db.execute({
        sql: "UPDATE suscripciones SET estado = 'rechazada', updated_at = ? WHERE id = ?",
        args: [new Date().toISOString(), suscripcion.id],
      });

      console.log(`❌ Pago rechazado: ${referencia}`);
      return NextResponse.json({ success: true, message: "Pago rechazado" });
    }

    return NextResponse.json({ success: true, message: "Evento procesado" });
  } catch (error: any) {
    console.error("Error en webhook de Wompi:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: error.message },
      { status: 500 }
    );
  }
}

// Wompi también hace GET para verificar el webhook
export async function GET() {
  return NextResponse.json({ success: true, message: "Webhook activo" });
}