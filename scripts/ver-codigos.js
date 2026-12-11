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
  const result = await db.execute("SELECT codigo, dias_acceso, usos_actuales, usos_maximos, creado_en FROM codigos_beta ORDER BY dias_acceso DESC, creado_en DESC");

  console.log('🎟️  Estado de códigos beta:\n');
  console.log('CÓDIGO                              | DÍAS | USOS | ESTADO');
  console.log('─'.repeat(80));

  result.rows.forEach((c) => {
    const estado = c.usos_actuales >= c.usos_maximos ? '❌ AGOTADO' : '✅ DISPONIBLE';
    console.log(`${c.codigo.padEnd(36)} | ${String(c.dias_acceso).padEnd(4)} | ${c.usos_actuales}/${c.usos_maximos}    | ${estado}`);
  });

  const disponibles = result.rows.filter(c => c.usos_actuales < c.usos_maximos).length;
  const agotados = result.rows.filter(c => c.usos_actuales >= c.usos_maximos).length;

  console.log('\n' + '─'.repeat(80));
  console.log(`📊 Resumen:`);
  console.log(`   ✅ Disponibles: ${disponibles}`);
  console.log(`   ❌ Agotados:    ${agotados}`);
  console.log(`   📋 Total:       ${result.rows.length}`);

  process.exit(0);
})();