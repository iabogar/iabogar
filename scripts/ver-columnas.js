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
  console.log('🔍 Columnas de la tabla abogados:\n');
  
  const result = await db.execute("PRAGMA table_info(abogados)");
  
  result.rows.forEach((col) => {
    console.log(`  ${String(col.cid).padStart(2)} | ${col.name.padEnd(25)} | ${col.type}`);
  });

  console.log('\n🔍 Tablas existentes:\n');
  
  const tablas = await db.execute("SELECT name FROM sqlite_master WHERE type='table'");
  tablas.rows.forEach((t) => console.log('  -', t.name));

  process.exit(0);
})();