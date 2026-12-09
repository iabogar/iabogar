import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

(async () => {
  const tables = await db.execute(
    `SELECT name FROM sqlite_master WHERE type='table' ORDER BY name`
  );

  console.log("\n📋 TABLAS EN LA BASE DE DATOS:\n");

  for (const t of tables.rows) {
    const name = String(t.name);
    console.log(`\n═══ ${name} ═══`);
    const cols = await db.execute(`PRAGMA table_info(${name})`);
    cols.rows.forEach((c) => {
      const flags = [c.pk ? "PK" : "", c.notnull ? "NOT NULL" : ""]
        .filter(Boolean)
        .join(" ");
      console.log(`   ${String(c.name).padEnd(22)} ${String(c.type).padEnd(12)} ${flags}`);
    });
  }

  console.log("\n✅ Fin del esquema\n");
})().catch((e) => {
  console.error("❌ Error:", e);
  process.exit(1);
});