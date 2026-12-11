const { createClient } = require('@libsql/client');
const { readFileSync } = require('fs');
const { join } = require('path');

// Cargar variables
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

console.log('📡 Base de datos:', envVars.TURSO_DATABASE_URL);

const db = createClient({
  url: envVars.TURSO_DATABASE_URL,
  authToken: envVars.TURSO_AUTH_TOKEN,
});

// Verificar columnas actuales primero
(async () => {
  console.log('\n🔍 Columnas actuales de abogados:\n');
  const cols = await db.execute("PRAGMA table_info(abogados)");
  const nombres = cols.rows.map(c => c.name);
  console.log(nombres.join(', '));

  // Leer SQL de migración
  const sql = readFileSync('./scripts/migrar-trials.sql', 'utf-8');
  const statements = sql.split(';').filter(s => s.trim().length > 0);

  console.log(`\n📋 Ejecutando ${statements.length} sentencias...\n`);

  for (const stmt of statements) {
    try {
      await db.execute(stmt);
      console.log('✅', stmt.trim().replace(/\n/g, ' ').substring(0, 70));
    } catch (err) {
      const msg = err.message || String(err);
      if (msg.includes('duplicate') || msg.includes('already exists') || msg.includes('no such column')) {
        console.log('⏭️  (ya existe)', stmt.trim().replace(/\n/g, ' ').substring(0, 70));
      } else {
        console.log('❌', msg.substring(0, 120));
      }
    }
  }

  console.log('\n🔍 Columnas después de migrar:\n');
  const cols2 = await db.execute("PRAGMA table_info(abogados)");
  const nombres2 = cols2.rows.map(c => c.name);
  console.log(nombres2.join(', '));

  console.log('\n🎉 Migración en base REAL completada');
  process.exit(0);
})();