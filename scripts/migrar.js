const { createClient } = require('@libsql/client');
const { readFileSync } = require('fs');
const { join } = require('path');

// ====== Leer .env.local manualmente ======
const envPath = join(process.cwd(), '.env.local');
console.log('📄 Leyendo:', envPath);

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

const TURSO_DATABASE_URL = envVars.TURSO_DATABASE_URL;
const TURSO_AUTH_TOKEN = envVars.TURSO_AUTH_TOKEN;

if (!TURSO_DATABASE_URL) {
  console.error('❌ No se encontró TURSO_DATABASE_URL en .env.local');
  console.error('📋 Variables encontradas:', Object.keys(envVars).join(', '));
  process.exit(1);
}

console.log('🚀 Conectando a Turso...');
console.log('📡 URL:', TURSO_DATABASE_URL.substring(0, 40) + '...');

const db = createClient({
  url: TURSO_DATABASE_URL,
  authToken: TURSO_AUTH_TOKEN,
});

// ====== Ejecutar migración ======
const sql = readFileSync('./scripts/migrar-trials.sql', 'utf-8');
const statements = sql.split(';').filter(s => s.trim().length > 0);

console.log(`\n📋 Ejecutando ${statements.length} sentencias...\n`);

(async () => {
  for (const stmt of statements) {
    try {
      await db.execute(stmt);
      console.log('✅', stmt.trim().replace(/\n/g, ' ').substring(0, 70));
    } catch (err) {
      const msg = err.message || String(err);
      if (msg.includes('duplicate') || msg.includes('already exists')) {
        console.log('⏭️  (ya existe)', stmt.trim().replace(/\n/g, ' ').substring(0, 70));
      } else {
        console.log('❌', msg.substring(0, 120));
      }
    }
  }

  console.log('\n🎉 Migración completada');
  process.exit(0);
})();