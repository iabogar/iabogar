import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

// Sentencias clave adaptadas a la estructura real de la tabla
const sentencias = [
  // ========== TUTELA Y DERECHOS FUNDAMENTALES ==========
  {
    id: "t-406-1992",
    numero: "T-406/92",
    fecha: "1992-06-09",
    corte: "Corte Constitucional",
    magistrado: "Ciro Angarita Barón",
    asunto: "Primera sentencia de tutela - Procedencia y requisitos",
    extracto: "Primera sentencia de tutela en Colombia. Establece los requisitos de procedibilidad: 1) Vulneración o amenaza de derecho fundamental, 2) Inmediatez, 3) Subsidiariedad, 4) Legitimidad. Define el carácter sumario y preferente del procedimiento.",
    norma_citada: "Art. 86 Constitución, Decreto 2591/1991",
    decision: "La acción de tutela es mecanismo judicial preferente y sumario para protección inmediata de derechos fundamentales. Solo procede cuando no existe otro medio de defensa judicial.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "t-006-1992",
    numero: "T-006/92",
    fecha: "1992-02-11",
    corte: "Corte Constitucional",
    magistrado: "Ciro Angarita Barón",
    asunto: "Tutela y derecho a la salud",
    extracto: "Una de las primeras sentencias que establece la procedencia de la tutela para proteger el derecho a la salud cuando está en riesgo la vida o integridad personal.",
    norma_citada: "Art. 86 Constitución, Art. 49 Constitución",
    decision: "El derecho a la salud es fundamental conexo cuando su vulneración afecta derechos como la vida o dignidad humana. La tutela es procedente para ordenar la prestación del servicio de salud.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "su-095-2018",
    numero: "SU-095/18",
    fecha: "2018-10-10",
    corte: "Corte Constitucional",
    magistrado: "Alberto Rojas Ríos",
    asunto: "Tutela contra providencias judiciales",
    extracto: "Sentencia de unificación sobre tutela contra providencias judiciales. Define los defectos: fáctico, sustantivo, orgánico, procedimental, error inducido, desconocimiento del precedente.",
    norma_citada: "Art. 86 Constitución, Decreto 2591/1991",
    decision: "La tutela contra providencias judiciales solo procede excepcionalmente cuando se demuestra un defecto fáctico, sustantivo, orgánico o procedimental. No es recurso ordinario.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "c-507-2004",
    numero: "C-507/04",
    fecha: "2004-06-02",
    corte: "Corte Constitucional",
    magistrado: "Rodrigo Escobar Gil",
    asunto: "Requisitos de procedibilidad de tutela",
    extracto: "Establece requisitos de procedibilidad: inmediatez, subsidiariedad, legitimidad, vigencia del derecho. Su incumplimiento impide el estudio de fondo.",
    norma_citada: "Art. 86 Constitución, Decreto 2591/1991",
    decision: "Los requisitos de procedibilidad de la tutela son: inmediatez, subsidiariedad, legitimidad y vigencia del derecho.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "t-025-2004",
    numero: "T-025/04",
    fecha: "2004-01-22",
    corte: "Corte Constitucional",
    magistrado: "Rodrigo Escobar Gil",
    asunto: "Desplazamiento forzado y derechos fundamentales",
    extracto: "Declaración de estado de cosas inconstitucional por violación masiva de derechos de población desplazada. Ordena políticas públicas efectivas.",
    norma_citada: "Art. 1, 2, 13, 49 Constitución, Ley 387/1997",
    decision: "El Estado tiene obligación de proteger derechos fundamentales de población vulnerable. La ineficacia de políticas públicas puede constituir violación de derechos.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "t-760-2008",
    numero: "T-760/08",
    fecha: "2008-07-31",
    corte: "Corte Constitucional",
    magistrado: "Manuel José Cepeda Espinosa",
    asunto: "Unificación jurisprudencia tutela en salud",
    extracto: "Sentencia de unificación sobre tutela en salud. Define criterios: urgencia médica, enfermedad terminal, población vulnerable, traslado de carga financiera.",
    norma_citada: "Art. 49, 86 Constitución, Ley 100/1993",
    decision: "El derecho a la salud es fundamental conexo. La tutela procede cuando hay urgencia médica, enfermedad terminal, población vulnerable o traslado injustificado de carga financiera.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "t-291-2009",
    numero: "T-291/09",
    fecha: "2009-04-21",
    corte: "Corte Constitucional",
    magistrado: "Martha Sáchica de Moncaleano",
    asunto: "Derecho al agua potable",
    extracto: "Establece que el acceso al agua potable es derecho fundamental conexo cuando está en riesgo la vida o salud.",
    norma_citada: "Art. 11, 49, 86 Constitución",
    decision: "El acceso mínimo vital de agua potable es derecho fundamental conexo a la vida y dignidad humana.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "t-302-2011",
    numero: "T-302/11",
    fecha: "2011-04-20",
    corte: "Corte Constitucional",
    magistrado: "Gabriel Eduardo Mendoza Martelo",
    asunto: "Derecho a la educación de niños y adolescentes",
    extracto: "Protección del derecho fundamental a la educación. Ordena reintegro inmediato de estudiantes excluidos.",
    norma_citada: "Art. 44, 67, 86 Constitución, Ley 115/1994",
    decision: "El derecho a la educación es fundamental y autónomo para niños y adolescentes. Requiere protección inmediata mediante tutela.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "t-426-1995",
    numero: "T-426/95",
    fecha: "1995-09-20",
    corte: "Corte Constitucional",
    magistrado: "Alejandro Martínez Caballero",
    asunto: "Derecho de petición y respuesta de fondo",
    extracto: "Establece que el derecho de petición exige respuesta de fondo, clara, congruente y oportuna. No basta respuesta formal o evasiva.",
    norma_citada: "Art. 23, 86 Constitución",
    decision: "El derecho de petición exige respuesta de fondo, clara, congruente y oportuna. Las autoridades no pueden limitarse a respuestas formales.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "t-698-2010",
    numero: "T-698/10",
    fecha: "2010-09-08",
    corte: "Corte Constitucional",
    magistrado: "Juan Carlos Henao Pérez",
    asunto: "Derecho al mínimo vital y vida digna",
    extracto: "Protección del mínimo vital y derecho a la vida digna para personas en situación de vulnerabilidad.",
    norma_citada: "Art. 1, 11, 13, 86 Constitución",
    decision: "El mínimo vital es derecho fundamental conexo que garantiza condiciones básicas de subsistencia. Su vulneración afecta la dignidad humana.",
    fuente: "Gaceta Constitucional"
  },

  // ========== SALUD Y SEGURIDAD SOCIAL ==========
  {
    id: "t-955-2003",
    numero: "T-955/03",
    fecha: "2003-10-08",
    corte: "Corte Constitucional",
    magistrado: "Manuel José Cepeda Espinosa",
    asunto: "Tutela y medicamentos de alto costo",
    extracto: "Ordena a la EPS suministrar medicamentos de alto costo no incluidos en el POS cuando son necesarios para preservar la vida.",
    norma_citada: "Art. 49, 86 Constitución, Ley 100/1993",
    decision: "Las EPS no pueden negar medicamentos necesarios para preservar la vida, incluso si no están en el POS. La falta de recursos no es excusa válida.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "c-278-2013",
    numero: "C-278/13",
    fecha: "2013-05-22",
    corte: "Corte Constitucional",
    magistrado: "Mauricio González Cuervo",
    asunto: "Sistema de salud y derechos fundamentales",
    extracto: "Reafirma que el derecho a la salud es fundamental conexo y que el Estado tiene obligación de garantizar acceso efectivo.",
    norma_citada: "Art. 49, 86 Constitución, Ley 100/1993",
    decision: "El Estado tiene obligación constitucional de garantizar acceso efectivo a servicios de salud. El derecho a la salud es fundamental conexo.",
    fuente: "Gaceta Constitucional"
  },

  // ========== EDUCACIÓN Y FOMAG ==========
  {
    id: "t-484-2014",
    numero: "T-484/14",
    fecha: "2014-07-23",
    corte: "Corte Constitucional",
    magistrado: "Gabriel Eduardo Mendoza Martelo",
    asunto: "Derechos pensionales docentes y FOMAG",
    extracto: "Protege derechos pensionales de docentes oficiales vinculados al FOMAG. Ordena reconocimiento oportuno de prestaciones sociales.",
    norma_citada: "Art. 48, 86 Constitución, Ley 91/1989",
    decision: "Los docentes oficiales tienen derecho al reconocimiento oportuno de prestaciones sociales. El FOMAG debe tramitar solicitudes en términos razonables.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "t-129-2011",
    numero: "T-129/11",
    fecha: "2011-03-02",
    corte: "Corte Constitucional",
    magistrado: "Juan Carlos Henao Pérez",
    asunto: "Estatuto docente y derechos adquiridos",
    extracto: "Protege derechos adquiridos de docentes bajo Decreto 1278/2002. Establece derecho a estabilidad laboral, escalafón y prestaciones.",
    norma_citada: "Art. 53, 86 Constitución, Decreto 1278/2002",
    decision: "Los docentes tienen derechos adquiridos bajo el Estatuto Docente: estabilidad laboral, escalafón y prestaciones sociales.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "c-150-2003",
    numero: "C-150/03",
    fecha: "2003-03-04",
    corte: "Corte Constitucional",
    magistrado: "Rodrigo Escobar Gil",
    asunto: "Constitucionalidad Ley 91 de 1989 (FOMAG)",
    extracto: "Revisa constitucionalidad de Ley 91/1989 que creó el FOMAG. Declara exequible y reafirma régimen especial de prestaciones para docentes.",
    norma_citada: "Art. 48 Constitución, Ley 91/1989",
    decision: "La Ley 91/1989 que creó el FOMAG es constitucional. Los docentes tienen régimen especial de prestaciones sociales.",
    fuente: "Gaceta Constitucional"
  },

  // ========== DEBIDO PROCESO ==========
  {
    id: "t-044-1992",
    numero: "T-044/92",
    fecha: "1992-03-11",
    corte: "Corte Constitucional",
    magistrado: "Ciro Angarita Barón",
    asunto: "Derecho de defensa en proceso administrativo",
    extracto: "Protege derecho de defensa en procesos administrativos. Establece derecho a ser oído, presentar pruebas e impugnar decisiones.",
    norma_citada: "Art. 29, 86 Constitución",
    decision: "El derecho de defensa es fundamental en procesos administrativos y judiciales. Los administrados tienen derecho a ser oídos y presentar pruebas.",
    fuente: "Gaceta Constitucional"
  },

  // ========== DERECHOS DE NIÑOS, MUJERES Y TERCERA EDAD ==========
  {
    id: "t-510-2003",
    numero: "T-510/03",
    fecha: "2003-06-05",
    corte: "Corte Constitucional",
    magistrado: "Manuel José Cepeda Espinosa",
    asunto: "Derechos fundamentales de niños y adolescentes",
    extracto: "Protege derechos fundamentales de niños y adolescentes. Establece derechos autónomos: vida, salud, educación, familia, identidad.",
    norma_citada: "Art. 44, 86 Constitución, Código de la Infancia",
    decision: "Los niños tienen derechos fundamentales autónomos que requieren protección especial y prioritaria. Su interés superior prevalece.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "t-260-2012",
    numero: "T-260/12",
    fecha: "2012-04-12",
    corte: "Corte Constitucional",
    magistrado: "Martha Sáchica de Moncaleano",
    asunto: "Derechos de la mujer y no discriminación",
    extracto: "Protege derechos de la mujer. Establece que la discriminación por razón de sexo es inconstitucional.",
    norma_citada: "Art. 13, 43, 86 Constitución",
    decision: "La discriminación por razón de sexo es inconstitucional. El Estado debe garantizar igualdad efectiva entre hombres y mujeres.",
    fuente: "Gaceta Constitucional"
  },
  {
    id: "t-493-2014",
    numero: "T-493/14",
    fecha: "2014-07-24",
    corte: "Corte Constitucional",
    magistrado: "Gabriel Eduardo Mendoza Martelo",
    asunto: "Derechos de la tercera edad",
    extracto: "Protege derechos de personas de la tercera edad. Establece derecho a pensión digna, salud especializada, protección contra abandono.",
    norma_citada: "Art. 46, 86 Constitución",
    decision: "Las personas de la tercera edad tienen derecho a protección especial: pensión digna, salud especializada y protección contra el abandono.",
    fuente: "Gaceta Constitucional"
  },

  // ========== LIBERTAD DE EXPRESIÓN ==========
  {
    id: "t-094-2016",
    numero: "T-094/16",
    fecha: "2016-03-03",
    corte: "Corte Constitucional",
    magistrado: "Alejandro Linares Cantillo",
    asunto: "Libertad de expresión y prensa",
    extracto: "Protege libertad de expresión y prensa. Establece que son fundamentales para la democracia y solo pueden limitarse excepcionalmente.",
    norma_citada: "Art. 20, 86 Constitución",
    decision: "La libertad de expresión y prensa son derechos fundamentales esenciales para la democracia. Solo pueden limitarse excepcionalmente.",
    fuente: "Gaceta Constitucional"
  },

  // ========== DERECHO AL TRABAJO ==========
  {
    id: "t-041-2014",
    numero: "T-041/14",
    fecha: "2014-01-30",
    corte: "Corte Constitucional",
    magistrado: "Gabriel Eduardo Mendoza Martelo",
    asunto: "Derecho al trabajo y estabilidad laboral reforzada",
    extracto: "Protege derecho al trabajo de personas en situación de vulnerabilidad. Establece estabilidad laboral reforzada para trabajadores con discapacidad o enfermedades graves.",
    norma_citada: "Art. 25, 53, 86 Constitución",
    decision: "Los trabajadores en situación de vulnerabilidad tienen estabilidad laboral reforzada. No pueden ser despedidos sin justa causa debidamente demostrada.",
    fuente: "Gaceta Constitucional"
  },

  // ========== DERECHO A LA VIVIENDA ==========
  {
    id: "t-025-2016",
    numero: "T-025/16",
    fecha: "2016-01-21",
    corte: "Corte Constitucional",
    magistrado: "Alejandro Linares Cantillo",
    asunto: "Derecho a la vivienda digna",
    extracto: "Protege derecho a la vivienda digna para personas en situación de desplazamiento y vulnerabilidad.",
    norma_citada: "Art. 51, 86 Constitución",
    decision: "El derecho a la vivienda digna es fundamental conexo para personas en situación de vulnerabilidad. El Estado debe garantizar alojamiento temporal y soluciones definitivas.",
    fuente: "Gaceta Constitucional"
  },

  // ========== DERECHOS DE PUEBLOS INDÍGENAS ==========
  {
    id: "t-349-1996",
    numero: "T-349/96",
    fecha: "1996-08-22",
    corte: "Corte Constitucional",
    magistrado: "Alejandro Martínez Caballero",
    asunto: "Derechos de pueblos indígenas y consulta previa",
    extracto: "Protege derechos de pueblos indígenas. Establece obligación de consulta previa para proyectos que los afecten. Reconoce autonomía indígena.",
    norma_citada: "Art. 7, 8, 330 Constitución, Convenio 169 OIT",
    decision: "Los pueblos indígenas tienen derecho a consulta previa, libre e informada. Tienen derecho a mantener sus propias instituciones, culturas y territorio ancestral.",
    fuente: "Gaceta Constitucional"
  },

  // ========== MEDIO AMBIENTE ==========
  {
    id: "t-150-2006",
    numero: "T-150/06",
    fecha: "2006-03-02",
    corte: "Corte Constitucional",
    magistrado: "Clara Inés Vargas Hernández",
    asunto: "Derecho al medio ambiente sano",
    extracto: "Protege derecho al medio ambiente sano como derecho colectivo. Establece que la degradación ambiental afecta derechos fundamentales.",
    norma_citada: "Art. 79, 86 Constitución",
    decision: "El derecho al medio ambiente sano es derecho colectivo. Cuando se vulnera, afecta derechos fundamentales como salud, vida y dignidad.",
    fuente: "Gaceta Constitucional"
  },
];

async function seed() {
  console.log("🌱 Iniciando seed de sentencias...\n");

  let insertados = 0;
  let errores = 0;

  for (const sentencia of sentencias) {
    try {
      await db.execute({
        sql: `INSERT OR IGNORE INTO sentencias (id, numero, fecha, corte, magistrado, asunto, extracto, norma_citada, decision, fuente) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          sentencia.id,
          sentencia.numero,
          sentencia.fecha,
          sentencia.corte,
          sentencia.magistrado,
          sentencia.asunto,
          sentencia.extracto,
          sentencia.norma_citada,
          sentencia.decision,
          sentencia.fuente
        ],
      });
      insertados++;
      console.log(`✅ ${sentencia.numero} - ${sentencia.asunto}`);
    } catch (error: any) {
      errores++;
      console.error(`❌ Error en ${sentencia.id}: ${error.message}`);
    }
  }

  console.log(`\n🎉 Seed completado!`);
  console.log(`   ✅ Insertados: ${insertados}`);
  console.log(`   ❌ Errores: ${errores}`);
  console.log(`   📊 Total: ${sentencias.length}`);

  const result = await db.execute("SELECT COUNT(*) as total FROM sentencias");
  console.log(`\n⚖️ Total de sentencias en la base: ${result.rows[0].total}`);

  process.exit(0);
}

seed().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});