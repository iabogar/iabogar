import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { z } from "zod";

const canjearSchema = z.object({
  codigo: z.string().min(5, "Código inválido"),
  abogado_id: z.string().min(1, "ID de abogado requerido"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = canjearSchema.parse(body);

    const db = getDb();

    // 1. Buscar el código beta
    const codigoResult = await db.execute({
      sql: "SELECT * FROM codigos_beta WHERE codigo = ?",
      args: [data.codigo],
    });

    if (codigoResult.rows.length === 0) {
      return NextResponse.json(
        { error: "INVALID_CODE", message: "Código no válido" },
        { status: 404 }
      );
    }

    const codigo = codigoResult.rows[0] as any;

    // 2. Verificar que no esté agotado
    if (codigo.usos_actuales >= codigo.usos_maximos) {
      return NextResponse.json(
        { error: "CODE_EXHAUSTED", message: "Este código ya fue utilizado" },
        { status: 400 }
      );
    }

    // 3. Verificar que el abogado exista
    const abogadoResult = await db.execute({
      sql: "SELECT id, nombre FROM abogados WHERE id = ?",
      args: [data.abogado_id],
    });

    if (abogadoResult.rows.length === 0) {
      return NextResponse.json(
        { error: "USER_NOT_FOUND", message: "Usuario no encontrado" },
        { status: 404 }
      );
    }

    // 4. Calcular fecha de expiración del acceso beta
    const betaExpires = new Date();
    betaExpires.setDate(betaExpires.getDate() + codigo.dias_acceso);

    // 5. Actualizar el abogado con acceso PRO por X días
    // NOTA: usamos plan_id (no plan)
    await db.execute({
      sql: `UPDATE abogados 
            SET plan_id = 'PRO', 
                plan_trial = 1, 
                trial_ends_at = ?, 
                beta_code = ?, 
                beta_expires_at = ?, 
                consultas_ia_limite = 200,
                creditos_disponibles = creditos_disponibles + 100
            WHERE id = ?`,
      args: [
        betaExpires.toISOString(),
        data.codigo,
        betaExpires.toISOString(),
        data.abogado_id,
      ],
    });

    // 6. Incrementar usos del código
    await db.execute({
      sql: "UPDATE codigos_beta SET usos_actuales = usos_actuales + 1 WHERE codigo = ?",
      args: [data.codigo],
    });

    return NextResponse.json(
      {
        success: true,
        message: `🎉 ¡Código canjeado! Tienes ${codigo.dias_acceso} días de acceso PRO con 200 consultas IA/mes + 100 créditos extra.`,
        abogado: {
          plan_id: "PRO",
          beta_code: data.codigo,
          dias_acceso: codigo.dias_acceso,
          expira_el: betaExpires.toISOString(),
          consultas_ia_limite: 200,
          creditos_disponibles: 100,
        },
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
    console.error("Error en canjear código beta:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Error al canjear código" },
      { status: 500 }
    );
  }
}