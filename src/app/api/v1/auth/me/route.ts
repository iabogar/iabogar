import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { verifyToken, getTokenFromHeader } from "@/lib/auth";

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

    return NextResponse.json(
      {
        success: true,
        abogado: {
          id: abogado.id,
          email: abogado.email,
          nombre: abogado.nombre,
          especialidad: abogado.especialidad || null,
          tarjeta_profesional: abogado.tarjeta_profesional || null,
          plan_id: abogado.plan_id || "free",
          fecha_expiracion: abogado.fecha_expiracion || null,
          expedientes_usados: abogado.expedientes_usados || 0,
          llamadas_ia_usadas: abogado.llamadas_ia_usadas || 0,
          fases_ia_usadas: abogado.fases_ia_usadas || 0,
          created_at: abogado.created_at || null,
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