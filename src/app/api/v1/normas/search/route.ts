import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { z } from "zod";

const searchSchema = z.object({
  q: z.string().min(1, "El término de búsqueda es requerido"),
  materia: z.string().optional(),
  tipo: z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q") || "";
    const materia = searchParams.get("materia") || "";
    const tipo = searchParams.get("tipo") || "";

    const data = searchSchema.parse({ q, materia, tipo });

    const db = getDb();
    const searchTerm = `%${data.q}%`;
    const materiaTerm = data.materia ? `%${data.materia}%` : "%";
    const tipoTerm = data.tipo ? `%${data.tipo}%` : "%";

    // Búsqueda en normas
    const normasResult = await db.execute({
      sql: `
        SELECT id, tipo, numero, anio, titulo, articulo, contenido, materia, fuente
        FROM normas
        WHERE (
          titulo LIKE ? OR
          contenido LIKE ? OR
          materia LIKE ? OR
          articulo LIKE ?
        )
        AND materia LIKE ?
        AND tipo LIKE ?
        ORDER BY
          CASE
            WHEN titulo LIKE ? THEN 1
            WHEN contenido LIKE ? THEN 2
            ELSE 3
          END,
          anio DESC
        LIMIT 20
      `,
      args: [
        searchTerm, searchTerm, searchTerm, searchTerm,
        materiaTerm, tipoTerm,
        searchTerm, searchTerm,
      ],
    });

    // Búsqueda en sentencias
    const sentenciasResult = await db.execute({
      sql: `
        SELECT id, numero, fecha, corte, magistrado, asunto, extracto, norma_citada, decision, fuente
        FROM sentencias
        WHERE (
          numero LIKE ? OR
          asunto LIKE ? OR
          extracto LIKE ? OR
          decision LIKE ? OR
          norma_citada LIKE ?
        )
        ORDER BY fecha DESC
        LIMIT 10
      `,
      args: [searchTerm, searchTerm, searchTerm, searchTerm, searchTerm],
    });

    return NextResponse.json({
      success: true,
      total_normas: normasResult.rows.length,
      total_sentencias: sentenciasResult.rows.length,
      termino: data.q,
      normas: normasResult.rows,
      sentencias: sentenciasResult.rows,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: "VALIDATION_ERROR",
          details: error.issues.map((i) => ({
            field: i.path.join("."),
            message: i.message,
          })),
        },
        { status: 400 }
      );
    }
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Error en la búsqueda" },
      { status: 500 }
    );
  }
}