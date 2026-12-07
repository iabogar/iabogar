import { NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { verifyToken, getTokenFromHeader } from "@/lib/auth";

interface LimiteResultado {
  puedeContinuar: boolean;
  error?: NextResponse;
  plan?: any;
}

export async function verificarLimiteIA(req: Request): Promise<LimiteResultado> {
  const authHeader = req.headers.get("authorization");
  const token = getTokenFromHeader(authHeader);

  if (!token) {
    return {
      puedeContinuar: false,
      error: NextResponse.json(
        { error: "UNAUTHORIZED", message: "No autenticado" },
        { status: 401 }
      ),
    };
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return {
      puedeContinuar: false,
      error: NextResponse.json(
        { error: "INVALID_TOKEN", message: "Token inválido" },
        { status: 401 }
      ),
    };
  }

  const db = getDb();

  // Obtener abogado con su plan
  const result = await db.execute({
    sql: `SELECT a.*, p.max_llamadas_ia, p.max_fases_ia, p.nombre as plan_nombre
          FROM abogados a
          LEFT JOIN planes p ON a.plan_id = p.id
          WHERE a.id = ?`,
    args: [decoded.id],
  });

  if (result.rows.length === 0) {
    return {
      puedeContinuar: false,
      error: NextResponse.json(
        { error: "NOT_FOUND", message: "Abogado no encontrado" },
        { status: 404 }
      ),
    };
  }

  const abogado = result.rows[0] as any;
  const maxLlamadas = abogado.max_llamadas_ia || 10;
  const usadas = abogado.llamadas_ia_usadas || 0;

  if (usadas >= maxLlamadas) {
    return {
      puedeContinuar: false,
      error: NextResponse.json(
        {
          error: "LIMIT_EXCEEDED",
          message: `⚠️ Has alcanzado el límite de ${maxLlamadas} llamadas IA de tu plan ${abogado.plan_nombre || "Free"}. Actualiza tu plan para continuar.`,
          plan_actual: abogado.plan_id,
          limite: maxLlamadas,
          usados: usadas,
        },
        { status: 429 }
      ),
      plan: {
        id: abogado.plan_id,
        nombre: abogado.plan_nombre,
        limite: maxLlamadas,
        usados: usadas,
      },
    };
  }

  return { puedeContinuar: true, plan: { id: abogado.plan_id, nombre: abogado.plan_nombre, limite: maxLlamadas, usados: usadas } };
}

export async function incrementarContadorIA(abogadoId: string) {
  const db = getDb();
  await db.execute({
    sql: `UPDATE abogados 
          SET llamadas_ia_usadas = COALESCE(llamadas_ia_usadas, 0) + 1,
              fases_ia_usadas = COALESCE(fases_ia_usadas, 0) + 1
          WHERE id = ?`,
    args: [abogadoId],
  });
}

export async function obtenerInfoPlan(abogadoId: string) {
  const db = getDb();
  const result = await db.execute({
    sql: `SELECT a.plan_id, a.llamadas_ia_usadas, a.fases_ia_usadas,
                 p.nombre as plan_nombre, p.max_llamadas_ia, p.max_fases_ia
          FROM abogados a
          LEFT JOIN planes p ON a.plan_id = p.id
          WHERE a.id = ?`,
    args: [abogadoId],
  });
  return result.rows[0] as any;
}