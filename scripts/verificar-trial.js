const { createClient } = require('@libsql/client');
const { readFileSync } = require('fs');
const { join } = require('path');

const envPath = join(process.cwd(), '.env.local');
const envContent = readFileSync(envPath, 'utf-8');
const envVars = {};

envContent.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith('#')) {
    const match = trimmed.match(/^([^=]+)=(.*)$/);
    if (match) envVars[match[1].trim()] = match[2].trim();
  }
});

const db = createClient({
  url: envVars.TURSO_DATABASE_URL,
  authToken: envVars.TURSO_AUTH_TOKEN,
});

(async () => {
  console.log('🔍 Buscando usuario de prueba...\n');

  const result = await db.execute({
    sql: "SELECT nombre, email, plan_id, plan_trial, trial_ends_at, consultas_ia_limite, consultas_ia_usadas FROM abogados WHERE email = ?",
    args: ['prueba@iabogados.com'],
  });

  if (result.rows.length === 0) {
    console.log('❌ Usuario prueba@iabogados.com no encontrado.');
    console.log('👉 Regístrate en http://localhost:3000/register primero.');
    process.exit(0);
  }

  const u = result.rows[0];
  console.log('👤 Usuario:', u.nombre);
  console.log('📧 Email:', u.email);
  console.log('⭐ plan_id:', u.plan_id);
  console.log('🎁 Trial activo:', u.plan_trial === 1 ? 'SÍ ✅' : 'NO ❌');
  console.log('⏰ Expira:', u.trial_ends_at || 'N/A');
  console.log('🧠 Límite IA:', u.consultas_ia_limite, 'consultas');
  console.log('📊 Usadas:', u.consultas_ia_usadas);

  if (u.trial_ends_at) {
    const fin = new Date(u.trial_ends_at);
    const ahora = new Date();
    const dias = Math.ceil((fin - ahora) / (1000 * 60 * 60 * 24));
    console.log(`📅 Días restantes: ${dias}`);
  }

  // Verificar todos los usuarios con trial
  console.log('\n📋 Todos los usuarios con trial activo:\n');
  const trials = await db.execute({
    sql: "SELECT nombre, email, plan_id, plan_trial, trial_ends_at FROM abogados WHERE plan_trial = 1",
    args: [],
  });

  if (trials.rows.length === 0) {
    console.log('  (ninguno)');
  } else {
    trials.rows.forEach((t) => {
      const dias = Math.ceil((new Date(t.trial_ends_at) - new Date()) / (1000 * 60 * 60 * 24));
      console.log(`  - ${t.nombre} (${t.email}) → plan_id: ${t.plan_id}, días restantes: ${dias}`);
    });
  }

  // Verificar códigos beta
  console.log('\n🎟️  Códigos beta disponibles:\n');
  const codigos = await db.execute("SELECT codigo, dias_acceso, usos_actuales, usos_maximos FROM codigos_beta");
  codigos.rows.forEach((c) => {
    const estado = c.usos_actuales >= c.usos_maximos ? 'AGOTADO' : 'DISPONIBLE';
    console.log(`  - ${c.codigo} → ${c.dias_acceso} días (${c.usos_actuales}/${c.usos_maximos}) [${estado}]`);
  });

  console.log('\n🎉 Verificación completada');
  process.exit(0);
})();