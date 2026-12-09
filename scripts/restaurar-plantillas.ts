import { createClient } from "@libsql/client";
import * as fs from "fs";
import * as path from "path";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

// ⚠️ ID del usuario de prueba a EXCLUIR
const USUARIO_PRUEBA = "8936ce6a-198f-4ff6-a647-901cea92ebe5";

// IDs a excluir explícitamente (plantillas de prueba o placeholder)
const IDS_EXCLUIDOS = [
  "[TIPO]-[NÚMERO]", // Plantilla placeholder
  "demanda-1796606137424", // Datos ficticios (Carlos Andrés Ramírez)
  "derecho_peticion-1796604154374", // Plantilla incompleta (contenido = '5')
];

(async () => {
  console.log("🔄 RESTAURANDO PLANTILLAS DESDE BACKUP\n");

  const sqlPath = path.join(process.cwd(), "plantillas.sql");
  if (!fs.existsSync(sqlPath)) {
    console.error("❌ No se encontró plantillas.sql en la raíz del proyecto");
    process.exit(1);
  }

  const sql = fs.readFileSync(sqlPath, "utf-8");

  // Extraer todos los INSERTs
  const insertRegex = /insert\s+into\s+"plantillas\s*"\s*\(.*?\)\s*values\s*\([\s\S]+?\);/gi;
  const inserts = sql.match(insertRegex) || [];

  console.log(`📋 Total de INSERTs en el archivo: ${inserts.length}\n`);

  // Filtrar los que NO sean de usuario de prueba ni placeholder
  const insertsValidos = inserts.filter((insert) => {
    const tieneUsuarioPrueba = insert.includes(`'${USUARIO_PRUEBA}'`);
    const tieneIdExcluido = IDS_EXCLUIDOS.some((id) =>
      insert.includes(`'${id}'`)
    );
    return !tieneUsuarioPrueba && !tieneIdExcluido;
  });

  console.log(`✅ INSERTs válidos: ${insertsValidos.length}`);
  console.log(`❌ Excluidos (prueba/placeholder): ${inserts.length - insertsValidos.length}\n`);

  let creadas = 0;
  let saltadas = 0;
  let errores = 0;

  for (const insert of insertsValidos) {
    // Limpiar espacios en nombres de columnas y tabla
    let sqlLimpio = insert
      .replace(/"plantillas\s*"/g, '"plantillas"')
      .replace(/"(\w+)\s*"/g, '"$1"')
      // Cambiar INSERT INTO por INSERT OR IGNORE
      .replace(/^insert\s+into/i, "INSERT OR IGNORE INTO");

    try {
      await db.execute(sqlLimpio);
      // Extraer nombre para mostrar
      const nombreMatch = sqlLimpio.match(/'([^']{3,60})',\s*'[^']*'/);
      const nombre = nombreMatch ? nombreMatch[1] : "—";
      console.log(`   ✅ ${nombre}`);
      creadas++;
    } catch (err: any) {
      if (err.message?.includes("UNIQUE") || err.message?.includes("constraint")) {
        saltadas++;
      } else {
        console.error(`   ❌ Error: ${err.message}`);
        errores++;
      }
    }
  }

  console.log("\n" + "═".repeat(60));
  console.log("📊 RESUMEN:");
  console.log(`   ✅ Creadas: ${creadas}`);
  console.log(`   ⏭️  Saltadas (ya existían): ${saltadas}`);
  console.log(`   ❌ Errores: ${errores}`);
  console.log(`   📋 Total procesadas: ${creadas + saltadas + errores}`);
  console.log("═".repeat(60));

  // Verificación final por área
  const total = await db.execute("SELECT COUNT(*) as total FROM plantillas");
  console.log(`\n🎯 Total de plantillas en la BD: ${(total.rows[0] as any).total}\n`);

  const porArea = await db.execute(
    "SELECT area, COUNT(*) as total FROM plantillas GROUP BY area ORDER BY total DESC"
  );
  console.log("📋 DISTRIBUCIÓN POR ÁREA:\n");
  porArea.rows.forEach((r) => {
    const row = r as any;
    console.log(`   • ${row.area}: ${row.total} plantillas`);
  });

  console.log("\n✅ Restauración completada\n");
})().catch((e) => {
  console.error("❌ Error fatal:", e.message);
  process.exit(1);
});