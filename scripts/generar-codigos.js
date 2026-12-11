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
  const cantidad = parseInt(process.argv[2]) || 10;
  const dias = parseInt(process.argv[3]) || 90;
  const consultas = parseInt(process.argv[4]) || 200;
  const creditos = parseInt(process.argv[5]) || 100;

  console.log(`🎟️  Generando ${cantidad} códigos beta...\n`);

  const codigos = [];
  for (let i = 0; i < cantidad; i++) {
    const codigo = `BETA-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    
    await db.execute({
      sql: `INSERT INTO codigos_beta (codigo, dias_acceso, usos_maximos) VALUES (?, ?, 1)`,
      args: [codigo, dias],
    });
    
    codigos.push(codigo);
  }

  console.log('✅ Códigos generados:\n');
  codigos.forEach((c, i) => console.log(`${i + 1}. ${c}`));
  
  console.log(`\n📋 Beneficios:`);
  console.log(`   - ${dias} días de acceso PRO`);
  console.log(`   - ${consultas} consultas IA/mes`);
  console.log(`   - ${creditos} créditos extra`);
  
  console.log('\n🎉 Listo para distribuir');
  process.exit(0);
})();