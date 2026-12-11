import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { verifyToken, getTokenFromHeader } from "@/lib/auth";
import { tieneTrialActivo, diasRestantesTrial, obtenerPlanEfectivo, obtenerLimiteIA, trialVencido } from "@/lib/trial";

export async function GET(req: NextRequest) {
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
        { error: "INVALID_TOKEN", message: "Token inválido o expirado" },
        { status: 401 }
      );
    }

    const db = getDb();
    
    const result = await db.execute({
      sql: "SELECT * FROM abogados WHERE id = ?",
      args: [decoded.id],
    });

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "Abogado no encontrado" },
        { status: 404 }
      );
    }

    const abogado = result.rows[0] as any;

    // 🆕 Verificar si el trial venció y actualizar a FREE
    if (trialVencido(abogado)) {
      await db.execute({
        sql: "UPDATE abogados SET plan_id = 'FREE', plan_trial = 0 WHERE id = ?",
        args: [abogado.id],
      });
    }

    // 🆕 Calcular valores efectivos
const planEfectivo = obtenerPlanEfectivo(abogado);
const diasRestantes = diasRestantesTrial(abogado);
const trialActivo = tieneTrialActivo(abogado);

// 🆕 Usar el límite real de la BD (puede ser 200 por código beta)
// Si no existe en BD, calcularlo desde el plan
const limiteIA = abogado.consultas_ia_limite ?? obtenerLimiteIA(abogado);

    return NextResponse.json(
      {
        success: true,
        abogado: {
          // Datos básicos
          id: abogado.id,
          email: abogado.email,
          nombre: abogado.nombre,
          especialidad: abogado.especialidad || null,
          tarjeta_profesional: abogado.tarjeta_profesional || null,
          created_at: abogado.created_at || null,
          
          // 🆕 Plan y trial (datos reales de BD)
          plan_id: abogado.plan_id || "FREE",
          plan_trial: abogado.plan_trial === 1 || abogado.plan_trial === true,
          trial_ends_at: abogado.trial_ends_at || null,
          beta_code: abogado.beta_code || null,
          beta_expires_at: abogado.beta_expires_at || null,
          
          // 🆕 Plan y trial (calculados)
          plan_efectivo: planEfectivo,
          dias_trial_restantes: diasRestantes,
          trial_activo: trialActivo,
          
          // 🆕 Límites de IA
          consultas_ia_usadas: abogado.consultas_ia_usadas || 0,
          consultas_ia_limite: limiteIA,
          consultas_ia_disponibles: Math.max(0, limiteIA - (abogado.consultas_ia_usadas || 0)),
          creditos_disponibles: abogado.creditos_disponibles || 0,
          periodo_inicio: abogado.periodo_inicio || null,
          
          // Datos legacy (para compatibilidad)
          fecha_expiracion: abogado.fecha_expiracion || null,
          expedientes_usados: abogado.expedientes_usados || 0,
          llamadas_ia_usadas: abogado.llamadas_ia_usadas || 0,
          fases_ia_usadas: abogado.fases_ia_usadas || 0,
        },
      },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch (error: any) {
    console.error("Error en /me:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: error.message },
      { status: 500 }
    );
  }
}