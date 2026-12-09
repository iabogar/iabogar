import { createClient } from "@libsql/client";
import * as readline from "readline";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

// Interfaz para confirmación
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const preguntar = (pregunta: string): Promise<string> => {
  return new Promise((resolve) => rl.question(pregunta, resolve));
};

// Función para hacer backup de una tabla
const backupTabla = async (nombre: string) => {
  const datos = await db.execute(`SELECT * FROM ${nombre}`);
  const archivo = `backup_${nombre}_${Date.now()}.json`;
  const fs = require("fs");
  fs.writeFileSync(archivo, JSON.stringify(datos.rows, null, 2));
  console.log(`   💾 Backup: ${archivo} (${datos.rows.length} registros)`);
  return datos.rows.length;
};

(async () => {
  console.log("🧹 LIMPIEZA DE DATOS DE PRUEBA - iAbogar\n");
  console.log("⚠️  ESTO BORRARÁ TODOS LOS DATOS DE USUARIOS DE PRUEBA");
  console.log("⚠️  Se conservarán: planes, normas, sentencias, prompts, glosario, términos, kits_marketing\n");

  // Contar registros actuales
  console.log("📊 ESTADO ACTUAL:\n");
  const tablas = [
    "abogados",
    "expedientes",
    "expediente_fases",
    "chat_mensajes",
    "plantillas",
    "pagos",
  ];

  const conteos: Record<string, number> = {};
  for (const tabla of tablas) {
    const res = await db.execute(`SELECT COUNT(*) as total FROM ${tabla}`);
    const total = Number((res.rows[0] as any).total);
    conteos[tabla] = total;
    console.log(`   • ${tabla}: ${total} registros`);
  }

  const totalRegistros = Object.values(conteos).reduce((a, b) => a + b, 0);
  console.log(`\n   TOTAL: ${totalRegistros} registros a eliminar\n`);

  if (totalRegistros === 0) {
    console.log("✅ No hay datos de prueba que eliminar.\n");
    rl.close();
    return;
  }

  // Confirmación
  console.log("═".repeat(60));
  const respuesta = await preguntar(
    `¿Continuar con la limpieza? (escribe "SI" para confirmar): `
  );
  rl.close();

  if (respuesta.trim() !== "SI") {
    console.log("\n❌ Operación cancelada. No se eliminó nada.\n");
    return;
  }

  console.log("\n🗑️  ELIMINANDO DATOS...\n");

  // Orden importa: primero las tablas con foreign keys
  const ordenEliminacion = [
    "chat_mensajes",
    "expediente_fases",
    "expedientes",
    "pagos",
    "plantillas",
    "abogados",
  ];

  for (const tabla of ordenEliminacion) {
    const antes = conteos[tabla];
    if (antes === 0) {
      console.log(`   ⏭️  ${tabla}: vacía, saltando`);
      continue;
    }

    try {
      const res = await db.execute(`DELETE FROM ${tabla}`);
      console.log(`   ✅ ${tabla}: eliminados ${antes} registros`);
    } catch (err: any) {
      console.error(`   ❌ ${tabla}: ${err.message}`);
    }
  }

  // Verificación final
  console.log("\n📊 VERIFICACIÓN FINAL:\n");
  for (const tabla of tablas) {
    const res = await db.execute(`SELECT COUNT(*) as total FROM ${tabla}`);
    const total = Number((res.rows[0] as any).total);
    const estado = total === 0 ? "✅" : "⚠️";
    console.log(`   ${estado} ${tabla}: ${total} registros`);
  }

  console.log("\n✅ Limpieza completada. La aplicación está lista para usuarios reales.\n");
  console.log("💡 Nota: Los datos de contenido (normas, sentencias, prompts, glosario, términos, kits_marketing) NO fueron tocados.\n");
})().catch((e) => {
  console.error("❌ Error:", e.message);
  rl.close();
  process.exit(1);
});