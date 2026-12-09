import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const ocultarEmail = (email: string) => {
  const [user, domain] = email.split("@");
  if (!domain) return "***";
  return `${user.slice(0, 2)}***@${domain}`;
};

(async () => {
  console.log("👥 USUARIOS REGISTRADOS EN iAbogar\n");

  const total = await db.execute("SELECT COUNT(*) as total FROM abogados");
  const totalAbogados = Number((total.rows[0] as any).total);
  console.log(`📊 Total de abogados registrados: ${totalAbogados}\n`);

  if (totalAbogados === 0) {
    console.log("⚠️  No hay abogados registrados aún.\n");
    return;
  }

  const abogados = await db.execute(`
    SELECT id, email, nombre, especialidad, tarjeta_profesional,
      plan_id, created_at, fases_ia_usadas, expedientes_usados,
      llamadas_ia_usadas, whatsapp, instagram, facebook, linkedin, tiktok
    FROM abogados 
    ORDER BY created_at DESC
  `);

  console.log("═".repeat(90));
  console.log(`  #  │ NOMBRE              │ EMAIL              │ PLAN    │ EXP │ IA  │ LLAM │ CREADO`);
  console.log("═".repeat(90));

  abogados.rows.forEach((row, idx) => {
    const r = row as any;
    const num = String(idx + 1).padStart(2);
    const nombre = String(r.nombre || "—").padEnd(19).slice(0, 19);
    const email = ocultarEmail(String(r.email || "")).padEnd(18).slice(0, 18);
    const plan = String(r.plan_id || "—").padEnd(7).slice(0, 7);
    const exp = String(r.expedientes_usados || 0).padEnd(3);
    const ia = String(r.fases_ia_usadas || 0).padEnd(3);
    const llam = String(r.llamadas_ia_usadas || 0).padEnd(4);
    const creado = r.created_at ? new Date(r.created_at).toLocaleDateString("es-CO") : "—";
    console.log(`  ${num}  │ ${nombre} │ ${email} │ ${plan} │ ${exp} │ ${ia} │ ${llam} │ ${creado}`);
  });

  console.log("═".repeat(90));

  console.log("\n📈 DISTRIBUCIÓN POR PLAN:\n");
  const porPlan = await db.execute(`
    SELECT plan_id, COUNT(*) as total FROM abogados GROUP BY plan_id ORDER BY total DESC
  `);
  porPlan.rows.forEach((row) => {
    const r = row as any;
    console.log(`   • ${r.plan_id || "(sin plan)"}: ${r.total} abogado(s)`);
  });

  console.log("\n📊 ESTADÍSTICAS DE USO:\n");
  const stats = await db.execute(`
    SELECT COUNT(*) as total,
      SUM(COALESCE(expedientes_usados, 0)) as total_exp,
      SUM(COALESCE(fases_ia_usadas, 0)) as total_ia,
      SUM(COALESCE(llamadas_ia_usadas, 0)) as total_llamadas
    FROM abogados
  `);
  const s = stats.rows[0] as any;
  console.log(`   • Total expedientes: ${Number(s.total_exp)}`);
  console.log(`   • Total fases IA:    ${Number(s.total_ia)}`);
  console.log(`   • Total llamadas IA: ${Number(s.total_llamadas)}`);

  const conRedes = await db.execute(`
    SELECT COUNT(*) as total FROM abogados 
    WHERE whatsapp IS NOT NULL OR instagram IS NOT NULL OR facebook IS NOT NULL
  `);
  console.log(`\n📱 Abogados con redes configuradas: ${Number((conRedes.rows[0] as any).total)} / ${totalAbogados}`);

  console.log("\n🆕 ÚLTIMOS 5 REGISTRADOS:\n");
  const ultimos = await db.execute(`
    SELECT nombre, email, created_at FROM abogados ORDER BY created_at DESC LIMIT 5
  `);
  ultimos.rows.forEach((row) => {
    const r = row as any;
    const fecha = new Date(r.created_at).toLocaleString("es-CO");
    console.log(`   • ${r.nombre} (${ocultarEmail(r.email)}) — ${fecha}`);
  });

  console.log("\n✅ Fin del reporte\n");
})().catch((e) => {
  console.error("❌ Error:", e.message);
  process.exit(1);
});