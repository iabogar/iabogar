import { getDb } from "@/lib/turso";

export async function buscarTerminosGlosario(texto: string): Promise<string> {
  try {
    const db = getDb();
    const palabras = texto
      .toLowerCase()
      .split(/\s+/)
      .filter((p) => p.length > 4)
      .slice(0, 10);

    if (palabras.length === 0) return "";

    const condiciones = palabras
      .map(() => "(termino LIKE ? OR sinonimos LIKE ?)")
      .join(" OR ");
    const args = palabras.flatMap((p) => [`%${p}%`, `%${p}%`]);

    const result = await db.execute({
      sql: `SELECT termino, definicion, area, sinonimos 
            FROM glosario 
            WHERE ${condiciones} 
            ORDER BY termino ASC
            LIMIT 8`,
      args,
    });

    if (result.rows.length === 0) return "";

    const textoGlosario = result.rows
      .map(
        (row) =>
          `- **${row.termino}** (${row.area}): ${row.definicion}${
            row.sinonimos ? ` | Sinónimos: ${row.sinonimos}` : ""
          }`
      )
      .join("\n\n");

    console.log(`\n📖 RAG glosario: ${result.rows.length} términos encontrados`);
    return `\n## TÉRMINOS JURÍDICOS ENCONTRADOS EN EL GLOSARIO\n${textoGlosario}\n`;
  } catch (error: any) {
    console.error("❌ Error RAG glosario:", error.message);
    return "";
  }
}