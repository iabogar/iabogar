const { createClient } = require('@libsql/client');
const { readFileSync, writeFileSync, mkdirSync } = require('fs');
const { join } = require('path');

// ====== Cargar variables de entorno ======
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

// ====== Obtener códigos de la BD ======
(async () => {
  console.log('📊 Obteniendo códigos de la base de datos...');
  
  const result = await db.execute(`
    SELECT codigo, dias_acceso, usos_actuales, usos_maximos, creado_en 
    FROM codigos_beta 
    ORDER BY dias_acceso DESC, creado_en ASC
  `);

  // Clasificar por rol
  const vip = result.rows.filter(c => c.dias_acceso === 180);
  const normal = result.rows.filter(c => c.dias_acceso === 90);
  const campana = result.rows.filter(c => c.dias_acceso === 30);

  console.log(`✅ ${vip.length} VIP, ${normal.length} Normal, ${campana.length} Campaña`);

  // ====== Generar HTML ======
  const fecha = new Date().toLocaleDateString('es-CO', { 
    year: 'numeric', month: 'long', day: 'numeric' 
  });

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>IAbogados - Guía de Códigos Beta</title>
  <style>
    @page {
      size: A4;
      margin: 2cm;
    }
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      color: #1a1a2e;
      line-height: 1.6;
      background: #fff;
    }
    .page {
      page-break-after: always;
      padding: 2cm;
    }
    .page:last-child {
      page-break-after: auto;
    }
    
    /* PORTADA */
    .portada {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      text-align: center;
      background: linear-gradient(135deg, #07182B 0%, #102B4E 50%, #1a3a6e 100%);
      color: white;
      padding: 3cm;
    }
    .portada .logo {
      font-size: 48px;
      margin-bottom: 20px;
    }
    .portada h1 {
      font-size: 42px;
      font-weight: 800;
      margin-bottom: 10px;
      background: linear-gradient(180deg, #E4D2A4 0%, #DAA520 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .portada h2 {
      font-size: 24px;
      font-weight: 300;
      color: #E4D2A4;
      margin-bottom: 40px;
    }
    .portada .info {
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(228,210,164,0.3);
      border-radius: 12px;
      padding: 20px 30px;
      margin-top: 30px;
      font-size: 14px;
    }
    .portada .fecha {
      margin-top: 40px;
      font-size: 16px;
      color: rgba(255,255,255,0.7);
    }

    /* SECCIONES */
    h1.section-title {
      font-size: 28px;
      color: #07182B;
      border-bottom: 3px solid #DAA520;
      padding-bottom: 10px;
      margin-bottom: 25px;
    }
    h2 {
      font-size: 20px;
      color: #102B4E;
      margin: 25px 0 12px 0;
    }
    h3 {
      font-size: 16px;
      color: #1a3a6e;
      margin: 18px 0 8px 0;
    }
    p {
      margin-bottom: 12px;
      font-size: 13px;
    }
    ul {
      margin: 10px 0 15px 25px;
    }
    li {
      margin-bottom: 6px;
      font-size: 13px;
    }

    /* TABLAS */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
      font-size: 12px;
    }
    th {
      background: #07182B;
      color: #E4D2A4;
      padding: 10px 8px;
      text-align: left;
      font-weight: 600;
    }
    td {
      padding: 8px;
      border-bottom: 1px solid #e0e0e0;
    }
    tr:nth-child(even) td {
      background: #f8f9fa;
    }
    .vip-row td {
      background: #fff9e6 !important;
      font-weight: 600;
    }

    /* CAJAS */
    .caja {
      background: #f8f9fa;
      border-left: 4px solid #DAA520;
      padding: 15px 20px;
      margin: 15px 0;
      border-radius: 0 8px 8px 0;
    }
    .caja-vip {
      background: linear-gradient(135deg, #fff9e6 0%, #fff4cc 100%);
      border-left-color: #DAA520;
    }
    .caja-normal {
      background: linear-gradient(135deg, #e8f4f8 0%, #d4ecf5 100%);
      border-left-color: #3B82F6;
    }
    .caja-campana {
      background: linear-gradient(135deg, #e8f8f0 0%, #d4f0e3 100%);
      border-left-color: #10B981;
    }

    /* CÓDIGOS */
    .codigo-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin: 15px 0;
    }
    .codigo-item {
      background: #f8f9fa;
      border: 1px solid #e0e0e0;
      border-radius: 6px;
      padding: 8px 12px;
      font-family: 'Courier New', monospace;
      font-size: 11px;
      font-weight: 600;
      color: #07182B;
    }
    .codigo-item.vip {
      background: #fff9e6;
      border-color: #DAA520;
    }

    /* ESTADÍSTICAS */
    .stats {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
      margin: 20px 0;
    }
    .stat-box {
      background: linear-gradient(135deg, #07182B 0%, #102B4E 100%);
      color: white;
      padding: 20px;
      border-radius: 10px;
      text-align: center;
    }
    .stat-box .numero {
      font-size: 36px;
      font-weight: 800;
      color: #E4D2A4;
    }
    .stat-box .label {
      font-size: 12px;
      color: rgba(255,255,255,0.8);
      margin-top: 5px;
    }

    /* PIE DE PÁGINA */
    .footer {
      text-align: center;
      font-size: 11px;
      color: #888;
      margin-top: 30px;
      padding-top: 15px;
      border-top: 1px solid #e0e0e0;
    }

    /* PRINT */
    @media print {
      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .page {
        page-break-after: always;
      }
    }
  </style>
</head>
<body>

  <!-- PORTADA -->
  <div class="page portada">
    <div class="logo">⚖️</div>
    <h1>IAbogados</h1>
    <h2>Guía de Códigos Beta y Sistema de Trials</h2>
    <div class="info">
      <strong>Plataforma de Inteligencia Artificial Jurídica</strong><br>
      Primera en Colombia · Diciembre 2026
    </div>
    <div class="fecha">
      Documento generado el ${fecha}
    </div>
  </div>

  <!-- SECCIÓN 1: RESUMEN DEL SISTEMA -->
  <div class="page">
    <h1 class="section-title">1. Resumen del Sistema</h1>
    
    <div class="caja">
      <strong>🎯 Objetivo:</strong> Permitir que abogados colombianos prueben IAbogados gratis antes de suscribirse, 
      generando confianza y validando el producto antes del lanzamiento comercial.
    </div>

    <h2>1.1 Cómo funciona el Trial Automático</h2>
    <ul>
      <li><strong>Cada usuario nuevo</strong> recibe automáticamente <strong>14 días de acceso PRO</strong> al registrarse</li>
      <li>Durante el trial tiene <strong>100 consultas IA/mes</strong> incluidas</li>
      <li>Al vencer el trial, el sistema baja automáticamente al plan <strong>FREE (5 consultas/mes)</strong></li>
      <li>El usuario puede <strong>canjear un código beta</strong> para extender el acceso</li>
    </ul>

    <h2>1.2 Cómo funciona los Códigos Beta</h2>
    <ul>
      <li>Cada código es <strong>único y de un solo uso</strong></li>
      <li>Al canjearlo, el usuario recibe acceso PRO por los días especificados</li>
      <li>El sistema registra qué código usó cada usuario (auditoría completa)</li>
      <li>Los códigos no se pueden transferir ni reutilizar</li>
    </ul>

    <h2>1.3 Estadísticas Actuales</h2>
    <div class="stats">
      <div class="stat-box">
        <div class="numero">${result.rows.length}</div>
        <div class="label">Códigos totales</div>
      </div>
      <div class="stat-box">
        <div class="numero">${result.rows.filter(c => c.usos_actuales < c.usos_maximos).length}</div>
        <div class="label">Disponibles</div>
      </div>
      <div class="stat-box">
        <div class="numero">${result.rows.filter(c => c.usos_actuales >= c.usos_maximos).length}</div>
        <div class="label">Canjeados</div>
      </div>
    </div>
  </div>

  <!-- SECCIÓN 2: PLANES Y LÍMITES -->
  <div class="page">
    <h1 class="section-title">2. Planes y Límites de IA</h1>

    <table>
      <thead>
        <tr>
          <th>Plan</th>
          <th>Consultas IA/mes</th>
          <th>Créditos extra</th>
          <th>Precio (COP)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>FREE</strong></td>
          <td>5</td>
          <td>0</td>
          <td>$0</td>
        </tr>
        <tr>
          <td><strong>PRO (Trial)</strong></td>
          <td>100</td>
          <td>0</td>
          <td>$0 (14 días)</td>
        </tr>
        <tr>
          <td><strong>PRO</strong></td>
          <td>100</td>
          <td>0</td>
          <td>$59.900/mes</td>
        </tr>
        <tr>
          <td><strong>EMPRESARIAL</strong></td>
          <td>500</td>
          <td>0</td>
          <td>$179.900/mes</td>
        </tr>
        <tr>
          <td><strong>BUFETE</strong></td>
          <td>2,000</td>
          <td>0</td>
          <td>$499.900/mes</td>
        </tr>
      </tbody>
    </table>

    <h2>2.1 Tipos de Códigos Beta</h2>

    <div class="caja caja-vip">
      <h3>🌟 VIP - 180 días</h3>
      <p><strong>Para:</strong> Abogados influyentes, presidentes de colegios, profesores universitarios</p>
      <p><strong>Beneficios:</strong> 180 días PRO + 500 consultas IA/mes + 200 créditos extra</p>
      <p><strong>Cantidad:</strong> ${vip.length} códigos</p>
    </div>

    <div class="caja caja-normal">
      <h3>⭐ NORMAL - 90 días</h3>
      <p><strong>Para:</strong> Beta cerrada, abogados de confianza, feedback detallado</p>
      <p><strong>Beneficios:</strong> 90 días PRO + 200 consultas IA/mes + 100 créditos extra</p>
      <p><strong>Cantidad:</strong> ${normal.length} códigos</p>
    </div>

    <div class="caja caja-campana">
      <h3>📢 CAMPAÑA - 30 días</h3>
      <p><strong>Para:</strong> Campañas en LinkedIn, redes sociales, eventos</p>
      <p><strong>Beneficios:</strong> 30 días PRO + 200 consultas IA/mes + 100 créditos extra</p>
      <p><strong>Cantidad:</strong> ${campana.length} códigos</p>
    </div>
  </div>

  <!-- SECCIÓN 3: ESTRATEGIA DE DISTRIBUCIÓN -->
  <div class="page">
    <h1 class="section-title">3. Estrategia de Distribución</h1>

    <h2>3.1 Fase 1: VIP (Semana 1)</h2>
    <div class="caja caja-vip">
      <p><strong>Objetivo:</strong> 5-10 abogados influyentes que den credibilidad al producto</p>
      <p><strong>Acción:</strong> Envío personalizado por email o WhatsApp</p>
      <p><strong>Mensaje clave:</strong> "Te ofrezco acceso VIP como fundador. A cambio, tu feedback y testimonio."</p>
    </div>

    <h2>3.2 Fase 2: Beta Cerrada (Semana 2-3)</h2>
    <div class="caja caja-normal">
      <p><strong>Objetivo:</strong> 20-30 abogados de confianza para feedback detallado</p>
      <p><strong>Acción:</strong> Invitación directa a colegas conocidos</p>
      <p><strong>Mensaje clave:</strong> "Quiero que seas de los primeros en probarlo. 90 días gratis."</p>
    </div>

    <h2>3.3 Fase 3: Campaña LinkedIn (Semana 4)</h2>
    <div class="caja caja-campana">
      <p><strong>Objetivo:</strong> 30-50 abogados pioneros vía redes sociales</p>
      <p><strong>Acción:</strong> Publicación en LinkedIn + respuesta por DM</p>
      <p><strong>Mensaje clave:</strong> "Comenta QUIERO y te envío tu código de 30 días gratis"</p>
    </div>

    <h2>3.4 Fase 4: Reserva</h2>
    <div class="caja">
      <p><strong>Objetivo:</strong> Guardar códigos para futuras campañas</p>
      <p><strong>Usos:</strong> Partnerships con universidades, eventos, regalos corporativos</p>
    </div>

    <h2>3.5 Costo por Código</h2>
    <table>
      <thead>
        <tr>
          <th>Tipo</th>
          <th>Consultas totales</th>
          <th>Costo Claude (aprox.)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>VIP (180 días)</td>
          <td>~3,000</td>
          <td>~$270.000 COP</td>
        </tr>
        <tr>
          <td>Normal (90 días)</td>
          <td>~600</td>
          <td>~$54.000 COP</td>
        </tr>
        <tr>
          <td>Campaña (30 días)</td>
          <td>~200</td>
          <td>~$18.000 COP</td>
        </tr>
      </tbody>
    </table>
    <p><em>* Costo estimado asumiendo uso completo. En la práctica, el 80% de usuarios usa menos del 50%.</em></p>
  </div>

  <!-- SECCIÓN 4: ANEXO - CÓDIGOS VIP -->
  <div class="page">
    <h1 class="section-title">4. Anexo A: Códigos VIP (180 días)</h1>
    <p><strong>Total:</strong> ${vip.length} códigos | <strong>Beneficios:</strong> 180 días PRO + 500 IA/mes + 200 créditos</p>
    
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Código</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
        ${vip.map((c, i) => `
        <tr class="vip-row">
          <td>${i + 1}</td>
          <td style="font-family: 'Courier New', monospace; font-weight: 600;">${c.codigo}</td>
          <td>${c.usos_actuales >= c.usos_maximos ? '❌ Usado' : '✅ Disponible'}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="footer">
      IAbogados · Documento confidencial · ${fecha}
    </div>
  </div>

  <!-- SECCIÓN 5: ANEXO - CÓDIGOS NORMAL -->
  <div class="page">
    <h1 class="section-title">5. Anexo B: Códigos Normal (90 días)</h1>
    <p><strong>Total:</strong> ${normal.length} códigos | <strong>Beneficios:</strong> 90 días PRO + 200 IA/mes + 100 créditos</p>
    
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Código</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
        ${normal.map((c, i) => `
        <tr>
          <td>${i + 1}</td>
          <td style="font-family: 'Courier New', monospace;">${c.codigo}</td>
          <td>${c.usos_actuales >= c.usos_maximos ? '❌ Usado' : '✅ Disponible'}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="footer">
      IAbogados · Documento confidencial · ${fecha}
    </div>
  </div>

  <!-- SECCIÓN 6: ANEXO - CÓDIGOS CAMPAÑA -->
  <div class="page">
    <h1 class="section-title">6. Anexo C: Códigos Campaña (30 días)</h1>
    <p><strong>Total:</strong> ${campana.length} códigos | <strong>Beneficios:</strong> 30 días PRO + 200 IA/mes + 100 créditos</p>
    
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Código</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
        ${campana.map((c, i) => `
        <tr>
          <td>${i + 1}</td>
          <td style="font-family: 'Courier New', monospace;">${c.codigo}</td>
          <td>${c.usos_actuales >= c.usos_maximos ? '❌ Usado' : '✅ Disponible'}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="footer">
      IAbogados · Documento confidencial · ${fecha}
    </div>
  </div>

</body>
</html>`;

  // ====== Guardar archivo ======
  const docsDir = join(process.cwd(), 'docs');
  mkdirSync(docsDir, { recursive: true });
  
  const outputPath = join(docsDir, 'guia-codigos-beta.html');
  writeFileSync(outputPath, html, 'utf-8');

  console.log('\n✅ Documento generado exitosamente');
  console.log(`📄 Ubicación: ${outputPath}`);
  console.log('\n🖨️  Para convertir a PDF:');
  console.log('   1. Abre el archivo en Chrome/Edge');
  console.log('   2. Presiona Ctrl+P');
  console.log('   3. Selecciona "Guardar como PDF"');
  console.log('   4. Guarda en tu carpeta de documentos');

  process.exit(0);
})();