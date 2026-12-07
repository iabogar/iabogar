import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const terminos = [
  // ========== TÉRMINOS CONSTITUCIONALES ==========
  {
    id: "term-001",
    nombre: "Término para fallar tutela",
    descripcion: "El juez constitucional debe fallar la acción de tutela dentro de este término",
    dias: 10,
    tipo_dias: "habiles",
    tipo_proceso: "tutela",
    norma_base: "Decreto 2591 de 1991, art. 11",
    area: "constitucional",
    aplicable_a: "juez",
    consecuencia: "Vencido el término, se configura falta disciplinaria del juez",
  },
  {
    id: "term-002",
    nombre: "Término para impugnar tutela",
    descripcion: "Término para impugnar el fallo de tutela ante el superior",
    dias: 3,
    tipo_dias: "habiles",
    tipo_proceso: "tutela",
    norma_base: "Decreto 2591 de 1991, art. 11",
    area: "constitucional",
    aplicable_a: "partes",
    consecuencia: "Vencido el término, el fallo queda en firme",
  },
  {
    id: "term-003",
    nombre: "Término para resolver derecho de petición",
    descripcion: "Término general para que la entidad responda un derecho de petición",
    dias: 15,
    tipo_dias: "habiles",
    tipo_proceso: "derecho_peticion",
    norma_base: "Ley 1755 de 2015, art. 14",
    area: "constitucional",
    aplicable_a: "entidad",
    consecuencia: "Vencido el término, opera silencio administrativo negativo y se puede interponer tutela",
  },
  {
    id: "term-004",
    nombre: "Término para resolver petición de documentos",
    descripcion: "Término especial cuando se solicitan copias o documentos",
    dias: 10,
    tipo_dias: "habiles",
    tipo_proceso: "derecho_peticion",
    norma_base: "Ley 1755 de 2015, art. 14",
    area: "constitucional",
    aplicable_a: "entidad",
    consecuencia: "Vencido el término, se puede interponer tutela por violación al derecho de petición",
  },

  // ========== TÉRMINOS ADMINISTRATIVOS ==========
  {
    id: "term-005",
    nombre: "Caducidad de la acción de nulidad",
    descripcion: "Término para interponer acción de nulidad y restablecimiento del derecho",
    dias: 120,
    tipo_dias: "habiles",
    tipo_proceso: "demanda_administrativa",
    norma_base: "CPACA (Ley 1437/2011), art. 164",
    area: "administrativo",
    aplicable_a: "demandante",
    consecuencia: "Vencido el término, se pierde el derecho a demandar la nulidad del acto",
  },
  {
    id: "term-006",
    nombre: "Término para interponer recurso de reposición",
    descripcion: "Término para interponer recurso de reposición contra actos administrativos",
    dias: 10,
    tipo_dias: "habiles",
    tipo_proceso: "recurso_administrativo",
    norma_base: "CPACA (Ley 1437/2011), art. 77",
    area: "administrativo",
    aplicable_a: "partes",
    consecuencia: "Vencido el término, el acto queda en firme",
  },
  {
    id: "term-007",
    nombre: "Término para interponer recurso de apelación",
    descripcion: "Término para apelar actos administrativos",
    dias: 10,
    tipo_dias: "habiles",
    tipo_proceso: "recurso_administrativo",
    norma_base: "CPACA (Ley 1437/2011), art. 77",
    area: "administrativo",
    aplicable_a: "partes",
    consecuencia: "Vencido el término, el acto queda en firme",
  },

  // ========== TÉRMINOS LABORALES ==========
  {
    id: "term-008",
    nombre: "Prescripción de acciones laborales ordinarias",
    descripcion: "Término de prescripción extintiva de las acciones ordinarias laborales",
    dias: 1095, // 3 años en días
    tipo_dias: "calendario",
    tipo_proceso: "demanda_laboral",
    norma_base: "CST, art. 488",
    area: "laboral",
    aplicable_a: "trabajador",
    consecuencia: "Vencido el término, se extingue la acción para reclamar prestaciones sociales",
  },
  {
    id: "term-009",
    nombre: "Término para contestar demanda laboral ordinaria",
    descripcion: "Término para que el demandado conteste la demanda en proceso ordinario laboral",
    dias: 20,
    tipo_dias: "habiles",
    tipo_proceso: "demanda_laboral",
    norma_base: "CPTSS, art. 72",
    area: "laboral",
    aplicable_a: "demandado",
    consecuencia: "Vencido el término sin contestar, se configuran los hechos como ciertos (allanamiento tácito)",
  },
  {
    id: "term-010",
    nombre: "Término para interponer recurso de apelación laboral",
    descripcion: "Término para apelar sentencia en proceso laboral",
    dias: 5,
    tipo_dias: "habiles",
    tipo_proceso: "demanda_laboral",
    norma_base: "CPTSS, art. 73",
    area: "laboral",
    aplicable_a: "partes",
    consecuencia: "Vencido el término, la sentencia queda en firme",
  },
  {
    id: "term-011",
    nombre: "Prescripción acción de nulidad del despido",
    descripcion: "Término para demandar la nulidad del despido sin justa causa",
    dias: 180, // 6 meses en días
    tipo_dias: "calendario",
    tipo_proceso: "demanda_laboral",
    norma_base: "CST, art. 488",
    area: "laboral",
    aplicable_a: "trabajador",
    consecuencia: "Vencido el término, se pierde el derecho a reclamar la nulidad del despido",
  },

  // ========== TÉRMINOS CIVILES ==========
  {
    id: "term-012",
    nombre: "Prescripción ordinaria de dominio (bienes inmuebles)",
    descripcion: "Término para adquirir propiedad por prescripción ordinaria",
    dias: 1825, // 5 años
    tipo_dias: "calendario",
    tipo_proceso: "demanda_civil",
    norma_base: "Código Civil, art. 2518",
    area: "civil",
    aplicable_a: "poseedor",
    consecuencia: "Cumplido el término, se puede declarar la pertenencia del inmueble",
  },
  {
    id: "term-013",
    nombre: "Prescripción extraordinaria de dominio (bienes inmuebles)",
    descripcion: "Término para adquirir propiedad por prescripción extraordinaria",
    dias: 3650, // 10 años
    tipo_dias: "calendario",
    tipo_proceso: "demanda_civil",
    norma_base: "Código Civil, art. 2529",
    area: "civil",
    aplicable_a: "poseedor",
    consecuencia: "Cumplido el término, se puede declarar la pertenencia sin justo título ni buena fe",
  },
  {
    id: "term-014",
    nombre: "Término para contestar demanda ordinaria civil",
    descripcion: "Término para contestar demanda en proceso ordinario civil",
    dias: 20,
    tipo_dias: "habiles",
    tipo_proceso: "demanda_civil",
    norma_base: "CGP, art. 421",
    area: "civil",
    aplicable_a: "demandado",
    consecuencia: "Vencido el término, se configuran los hechos como ciertos",
  },
  {
    id: "term-015",
    nombre: "Término para contestar demanda ejecutiva (excepciones)",
    descripcion: "Término para proponer excepciones en proceso ejecutivo",
    dias: 10,
    tipo_dias: "habiles",
    tipo_proceso: "demanda_civil",
    norma_base: "CGP, art. 442",
    area: "civil",
    aplicable_a: "demandado",
    consecuencia: "Vencido el término, se precluye la oportunidad de proponer excepciones",
  },
  {
    id: "term-016",
    nombre: "Término para interponer recurso de apelación civil",
    descripcion: "Término general para apelar en proceso civil",
    dias: 5,
    tipo_dias: "habiles",
    tipo_proceso: "demanda_civil",
    norma_base: "CGP, art. 319",
    area: "civil",
    aplicable_a: "partes",
    consecuencia: "Vencido el término, la providencia queda en firme",
  },
  {
    id: "term-017",
    nombre: "Término para interponer recurso de reposición civil",
    descripcion: "Término para interponer recurso de reposición en proceso civil",
    dias: 3,
    tipo_dias: "habiles",
    tipo_proceso: "demanda_civil",
    norma_base: "CGP, art. 309",
    area: "civil",
    aplicable_a: "partes",
    consecuencia: "Vencido el término, la providencia queda en firme",
  },

  // ========== TÉRMINOS DE FAMILIA ==========
  {
    id: "term-018",
    nombre: "Término para contestar demanda de familia",
    descripcion: "Término para contestar demanda en proceso de familia",
    dias: 20,
    tipo_dias: "habiles",
    tipo_proceso: "demanda_familia",
    norma_base: "CGP, art. 421 (aplicable supletoriamente)",
    area: "familia",
    aplicable_a: "demandado",
    consecuencia: "Vencido el término, se configuran los hechos como ciertos",
  },
  {
    id: "term-019",
    nombre: "Término para impugnar sentencia de divorcio",
    descripcion: "Término para impugnar sentencia de divorcio",
    dias: 5,
    tipo_dias: "habiles",
    tipo_proceso: "demanda_familia",
    norma_base: "CGP, art. 319",
    area: "familia",
    aplicable_a: "partes",
    consecuencia: "Vencido el término, la sentencia queda en firme",
  },

  // ========== TÉRMINOS PENALES ==========
  {
    id: "term-020",
    nombre: "Término de prescripción de la acción penal",
    descripcion: "Término máximo para que el Estado ejerza la acción penal (varía según pena máxima)",
    dias: 1825, // 5 años (mínimo, varía según delito)
    tipo_dias: "calendario",
    tipo_proceso: "proceso_penal",
    norma_base: "Código Penal, art. 83",
    area: "penal",
    aplicable_a: "fiscalía",
    consecuencia: "Vencido el término, se extingue la acción penal",
  },
  {
    id: "term-021",
    nombre: "Término para interponer recurso de apelación penal",
    descripcion: "Término para apelar sentencia en proceso penal",
    dias: 5,
    tipo_dias: "habiles",
    tipo_proceso: "proceso_penal",
    norma_base: "Ley 906 de 2004, art. 176",
    area: "penal",
    aplicable_a: "partes",
    consecuencia: "Vencido el término, la sentencia queda en firme",
  },
  {
    id: "term-022",
    nombre: "Término para interponer recurso de casación penal",
    descripcion: "Término para interponer recurso de casación en proceso penal",
    dias: 30,
    tipo_dias: "habiles",
    tipo_proceso: "proceso_penal",
    norma_base: "Ley 906 de 2004, art. 181",
    area: "penal",
    aplicable_a: "partes",
    consecuencia: "Vencido el término, la sentencia queda en firme",
  },

  // ========== TÉRMINOS COMERCIALES ==========
  {
    id: "term-023",
    nombre: "Prescripción de acciones cambiarias (pagaré, letra)",
    descripcion: "Término de prescripción de acciones derivadas de títulos valores",
    dias: 1095, // 3 años
    tipo_dias: "calendario",
    tipo_proceso: "demanda_comercial",
    norma_base: "Código de Comercio, art. 796",
    area: "comercial",
    aplicable_a: "tenedor",
    consecuencia: "Vencido el término, se extingue la acción ejecutiva contra el deudor",
  },
  {
    id: "term-024",
    nombre: "Término para contestar demanda ejecutiva comercial",
    descripcion: "Término para proponer excepciones en proceso ejecutivo comercial",
    dias: 10,
    tipo_dias: "habiles",
    tipo_proceso: "demanda_comercial",
    norma_base: "CGP, art. 442",
    area: "comercial",
    aplicable_a: "demandado",
    consecuencia: "Vencido el término, se precluye la oportunidad de proponer excepciones",
  },

  // ========== TÉRMINOS GENERALES ==========
  {
    id: "term-025",
    nombre: "Término para solicitar copias de actuaciones",
    descripcion: "Término para que el juzgado expida copias solicitadas",
    dias: 5,
    tipo_dias: "habiles",
    tipo_proceso: "general",
    norma_base: "CGP, art. 126",
    area: "procedimental",
    aplicable_a: "juzgado",
    consecuencia: "Vencido el término, se puede quejar ante el superior",
  },
  {
    id: "term-026",
    nombre: "Término para notificar sentencia",
    descripcion: "Término dentro del cual debe notificarse la sentencia",
    dias: 3,
    tipo_dias: "habiles",
    tipo_proceso: "general",
    norma_base: "CGP, art. 304",
    area: "procedimental",
    aplicable_a: "juzgado",
    consecuencia: "Vencido el término sin notificación, se puede solicitar que se haga",
  },
  {
    id: "term-027",
    nombre: "Término de ejecutoria de sentencia",
    descripcion: "Término para que la sentencia quede en firme (sin recursos)",
    dias: 5,
    tipo_dias: "habiles",
    tipo_proceso: "general",
    norma_base: "CGP, art. 309",
    area: "procedimental",
    aplicable_a: "partes",
    consecuencia: "Vencido el término sin interponer recursos, la sentencia queda en firme",
  },
];

async function seed() {
  console.log("🌱 Iniciando seed de términos procesales...\n");

  let insertados = 0;
  let existentes = 0;
  let errores = 0;

  for (const t of terminos) {
    try {
      const check = await db.execute({
        sql: "SELECT id FROM terminos_procesales WHERE id = ?",
        args: [t.id],
      });

      if (check.rows.length > 0) {
        console.log(`⏭️  ${t.nombre} - Ya existe`);
        existentes++;
        continue;
      }

      await db.execute({
        sql: `INSERT INTO terminos_procesales (id, nombre, descripcion, dias, tipo_dias, tipo_proceso, norma_base, area, aplicable_a, consecuencia)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [t.id, t.nombre, t.descripcion, t.dias, t.tipo_dias, t.tipo_proceso, t.norma_base, t.area, t.aplicable_a, t.consecuencia],
      });
      insertados++;
      console.log(`✅ ${t.nombre} (${t.dias} ${t.tipo_dias})`);
    } catch (error: any) {
      errores++;
      console.error(`❌ Error en ${t.id}: ${error.message}`);
    }
  }

  console.log(`\n🎉 Seed completado!`);
  console.log(`   ✅ Insertados: ${insertados}`);
  console.log(`   ⏭️  Ya existían: ${existentes}`);
  console.log(`   ❌ Errores: ${errores}`);

  const total = await db.execute("SELECT COUNT(*) as total FROM terminos_procesales");
  console.log(`\n⏰ Total de términos en la base: ${total.rows[0].total}`);

  const porArea = await db.execute("SELECT area, COUNT(*) as cantidad FROM terminos_procesales GROUP BY area ORDER BY cantidad DESC");
  console.log("\n📊 Términos por área:");
  for (const row of porArea.rows) {
    console.log(`   - ${row.area}: ${row.cantidad}`);
  }

  const porTipo = await db.execute("SELECT tipo_proceso, COUNT(*) as cantidad FROM terminos_procesales GROUP BY tipo_proceso ORDER BY cantidad DESC");
  console.log("\n📋 Términos por tipo de proceso:");
  for (const row of porTipo.rows) {
    console.log(`   - ${row.tipo_proceso}: ${row.cantidad}`);
  }

  process.exit(0);
}

seed().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});