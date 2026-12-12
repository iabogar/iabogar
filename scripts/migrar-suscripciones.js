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
  console.log('🗄️  Creando tabla de suscripciones...\n');

  await db.execute(`
    CREATE TABLE IF NOT EXISTS suscripciones (
      id TEXT PRIMARY KEY,
      abogado_id TEXT NOT NULL,
      plan TEXT NOT NULL,
      precio_cents INTEGER NOT NULL,
      estado TEXT NOT NULL DEFAULT 'pendiente',
      wompi_tx_id TEXT,
      wompi_reference TEXT,
      fecha_inicio TEXT,
      fecha_fin TEXT,
      metodo_pago TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (abogado_id) REFERENCES abogados(id)
    )
  `);

  // Índice para buscar rápido por abogado
  await db.execute(`
    CREATE INDEX IF NOT EXISTS idx_suscripciones_abogado ON suscripciones(abogado_id)
  `);

  // Índice para buscar por referencia de Wompi
  await db.execute(`
    CREATE INDEX IF NOT EXISTS idx_suscripciones_wompi ON suscripciones(wompi_reference)
  `);

  console.log('✅ Tabla "suscripciones" creada exitosamente');
  console.log('📋 Columnas: id, abogado_id, plan, precio_cents, estado, wompi_tx_id, wompi_reference, fecha_inicio, fecha_fin, metodo_pago, created_at, updated_at');

  process.exit(0);
})();