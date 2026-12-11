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
    if (match) {
      envVars[match[1].trim()] = match[2].trim();
    }
  }
});

const db = createClient({
  url: envVars.TURSO_DATABASE_URL,
  authToken: envVars.TURSO_AUTH_TOKEN,
});

(async () => {
  console.log('🔍 Verificando migración...\n');

  // 1. Ver columnas de abogados
  const abogado = await db.execute('SELECT plan_trial, trial_ends_at, consultas_ia_limite, creditos_disponibles FROM abogados LIMIT 1');
  console.log('✅ Tabla abogados:', abogado.rows.length > 0 ? 'OK' : 'VACÍA');

  // 2. Ver códigos beta
  const codigos = await db.execute('SELECT codigo, dias_acceso FROM codigos_beta LIMIT 3');
  console.log(`✅ Códigos beta: ${codigos.rows.length} registros`);
  codigos.rows.forEach(r => console.log('   -', r.codigo, `(${r.dias_acceso} días)`));

  // 3. Ver tablas creadas
  const tablas = await db.execute("SELECT name FROM sqlite_master WHERE type='table' AND name IN ('codigos_beta', 'packs_creditos', 'consultas_ia')");
  console.log(`✅ Tablas nuevas: ${tablas.rows.length}/3`);

  console.log('\n🎉 Verificación completada');
  process.exit(0);
})();