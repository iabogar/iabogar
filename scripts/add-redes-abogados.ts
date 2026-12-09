import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

(async () => {
  console.log("🔧 Agregando columnas de redes sociales a tabla 'abogados'...\n");

  const columnas = [
    { nombre: "whatsapp", tipo: "TEXT" },
    { nombre: "instagram", tipo: "TEXT" },
    { nombre: "facebook", tipo: "TEXT" },
    { nombre: "linkedin", tipo: "TEXT" },
  ];

  for (const col of columnas) {
    try {
      await db.execute(`ALTER TABLE abogados ADD COLUMN ${col.nombre} ${col.tipo}`);
      console.log(`✅ Columna '${col.nombre}' agregada`);
    } catch (err: any) {
      if (err.message?.includes("duplicate column")) {
        console.log(`⏭️  Columna '${col.nombre}' ya existe`);
      } else {
        console.error(`❌ Error agregando '${col.nombre}':`, err.message);
      }
    }
  }

  // Verificar resultado
  const cols = await db.execute("PRAGMA table_info(abogados)");
  console.log("\n📋 Estructura final de 'abogados':\n");
  cols.rows.forEach((c) => {
    console.log(`   ${String(c.name).padEnd(22)} ${String(c.type)}`);
  });

  console.log("\n✅ Migration completada\n");
})().catch((e) => {
  console.error("❌ Error:", e);
  process.exit(1);
});