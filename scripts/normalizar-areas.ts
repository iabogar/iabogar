import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

(async () => {
  console.log("🔧 NORMALIZANDO ÁREAS DE PLANTILLAS\n");

  // Ver estado actual
  const antes = await db.execute(
    "SELECT area, COUNT(*) as total FROM plantillas GROUP BY area ORDER BY total DESC"
  );
  console.log("📋 ANTES:\n");
  antes.rows.forEach((r) => {
    const row = r as any;
    console.log(`   • ${row.area}: ${row.total}`);
  });

  // Normalizar a minúsculas
  const result = await db.execute(
    `UPDATE plantillas SET area = LOWER(area) WHERE area != LOWER(area)`
  );
  console.log(`\n✅ ${result.rowsAffected} plantillas actualizadas\n`);

  // Verificar después
  const despues = await db.execute(
    "SELECT area, COUNT(*) as total FROM plantillas GROUP BY area ORDER BY total DESC"
  );
  console.log("📋 DESPUÉS:\n");
  despues.rows.forEach((r) => {
    const row = r as any;
    console.log(`   • ${row.area}: ${row.total}`);
  });

  const total = await db.execute("SELECT COUNT(*) as total FROM plantillas");
  console.log(`\n🎯 Total: ${(total.rows[0] as any).total} plantillas\n`);
})().catch((e) => {
  console.error("❌ Error:", e.message);
  process.exit(1);
});