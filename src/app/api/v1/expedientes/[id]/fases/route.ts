import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { v4 as uuidv4 } from "uuid";

// GET: Obtener todas las fases de un expediente
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; // ← AHORA con await
    const db = getDb();

    const result = await db.execute({
      sql: "SELECT * FROM expediente_fases WHERE expediente_id = ? ORDER BY created_at ASC",
      args: [id],
    });

    return NextResponse.json(
      {
        success: true,
        total: result.rows.length,
        fases: result.rows,
      },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch (error) {
    console.error("Get fases error:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Error al obtener fases" },
      { status: 500 }
    );
  }
}

// POST: Guardar/actualizar una fase
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; // ← AHORA con await
    const body = await req.json();
    const { fase, datos } = body;

    if (!fase || !datos) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", message: "fase y datos son requeridos" },
        { status: 400 }
      );
    }

    const db = getDb();

    const existing = await db.execute({
      sql: "SELECT id FROM expediente_fases WHERE expediente_id = ? AND fase = ?",
      args: [id, fase],
    });

    const datosJson = typeof datos === "string" ? datos : JSON.stringify(datos);

    if (existing.rows.length > 0) {
      const faseId = existing.rows[0].id;
      await db.execute({
        sql: "UPDATE expediente_fases SET datos = ?, updated_at = datetime('now') WHERE id = ?",
        args: [datosJson, faseId],
      });
      return NextResponse.json(
        { success: true, action: "updated", faseId },
        { headers: { "Content-Type": "application/json; charset=utf-8" } }
      );
    } else {
      const faseId = uuidv4();
      await db.execute({
        sql: "INSERT INTO expediente_fases (id, expediente_id, fase, datos) VALUES (?, ?, ?, ?)",
        args: [faseId, id, fase, datosJson],
      });
      return NextResponse.json(
        { success: true, action: "created", faseId },
        { headers: { "Content-Type": "application/json; charset=utf-8" } }
      );
    }
  } catch (error) {
    console.error("Post fase error:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Error al guardar fase" },
      { status: 500 }
    );
  }
}