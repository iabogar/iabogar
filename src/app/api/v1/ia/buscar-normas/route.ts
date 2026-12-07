import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";

// GET: Buscar normas relevantes según el texto del caso
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q") || "";
    const tipo = searchParams.get("tipo") || ""; // 'constitucion', 'ley', 'codigo', 'todos'

    if (!query) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", message: "Parámetro 'q' es requerido" },
        { status: 400 }
      );
    }

    const db = getDb();

    // Dividir la consulta en palabras clave
    const palabras = query
      .toLowerCase()
      .split(/\s+/)
      .filter((p) => p.length > 3) // Solo palabras de más de 3 caracteres
      .slice(0, 10); // Máximo 10 palabras

    if (palabras.length === 0) {
      return NextResponse.json({ normas: [], total: 0 });
    }

    // Construir búsqueda con LIKE para cada palabra
    const condiciones = palabras.map(() => "contenido LIKE ? OR nombre LIKE ? OR tags LIKE ?").join(" OR ");
    const args = palabras.flatMap((p) => [`%${p}%`, `%${p}%`, `%${p}%`]);

    let sql = `SELECT id, tipo, numero, nombre, articulo, substr(contenido, 1, 300) as contenido_corto, tags 
               FROM normas 
               WHERE ${condiciones}`;

    if (tipo && tipo !== "todos") {
      sql += ` AND tipo = ?`;
      args.push(tipo);
    }

    sql += " LIMIT 10";

    const result = await db.execute({ sql, args });

    const normas = result.rows.map((row) => ({
      id: row.id,
      tipo: row.tipo,
      numero: row.numero,
      nombre: row.nombre,
      articulo: row.articulo,
      contenido: row.contenido_corto,
      tags: row.tags,
    }));

    return NextResponse.json(
      { normas, total: normas.length, query },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch (error) {
    console.error("Error buscando normas:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Error al buscar normas" },
      { status: 500 }
    );
  }
}