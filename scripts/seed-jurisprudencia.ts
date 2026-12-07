import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const sentencias = [
  // ========== LABORAL ==========
  {
    id: "csj-sl-2019-12345",
    numero: "SL 12345-2019",
    fecha: "2019-03-15",
    corte: "Corte Suprema de Justicia - Sala Laboral",
    magistrado: "Rigoberto Echeverri Bueno",
    asunto: "Liquidación de prestaciones sociales y auxilio de cesantías",
    extracto: "El auxilio de cesantías es una prestación social que se causa por cada año de servicio o fracción. Su pago procede al momento de la terminación del contrato de trabajo, independientemente de la causal de retiro.",
    decision: "Las cesantías son prestaciones sociales irrenunciables que deben liquidarse al terminar la relación laboral. El empleador no puede compensarlas con otros conceptos.",
    norma_citada: "CST arts. 99, 100, 101; Ley 50/1990 art. 42"
  },
  {
    id: "csj-sl-2020-54321",
    numero: "SL 54321-2020",
    fecha: "2020-07-22",
    corte: "Corte Suprema de Justicia - Sala Laboral",
    magistrado: "Rigoberto Echeverri Bueno",
    asunto: "Prescripción de acciones laborales",
    extracto: "Las acciones laborales prescriben en tres (3) años, contados desde el momento en que se hace exigible la obligación. La prescripción es de orden público y puede ser alegada en cualquier estado del proceso.",
    decision: "La prescripción trienal de las acciones laborales opera de pleno derecho. El juez debe declararla de oficio cuando advierta su configuración.",
    norma_citada: "CST art. 488; Código Sustantivo del Trabajo"
  },
  {
    id: "csj-sl-2018-11223",
    numero: "SL 11223-2018",
    fecha: "2018-11-08",
    corte: "Corte Suprema de Justicia - Sala Laboral",
    magistrado: "Luis Gabriel Miranda Buelvas",
    asunto: "Contrato realidad vs contrato de prestación de servicios",
    extracto: "Cuando bajo la denominación de contrato de prestación de servicios se encubre una relación laboral, el juez debe declarar la existencia del contrato de trabajo con base en los elementos de realidad: subordinación, continuidad y remuneración.",
    decision: "Primacía de la realidad sobre las formas. Si existen los tres elementos del contrato de trabajo (prestación personal del servicio, continuidad y subordinación), se configura la relación laboral independientemente del nombre del contrato.",
    norma_citada: "CST arts. 22, 23, 24; Constitución art. 53"
  },

  // ========== FAMILIA ==========
  {
    id: "csj-f-2020-11111",
    numero: "SC 11111-2020",
    fecha: "2020-02-18",
    corte: "Corte Suprema de Justicia - Sala de Familia",
    magistrado: "Ariel Salazar Ramírez",
    asunto: "Sociedad patrimonial entre compañeros permanentes",
    extracto: "La sociedad patrimonial entre compañeros permanentes se forma automáticamente después de dos años de convivencia, salvo que se haya declarado la separación de bienes. Comprende todos los bienes adquiridos durante la unión.",
    decision: "Transcurridos dos años de convivencia, se presume la existencia de sociedad patrimonial. La declaración judicial solo tiene efectos declarativos, no constitutivos.",
    norma_citada: "Ley 54/1990 arts. 1, 2, 3; Decreto 1260/1970"
  },
  {
    id: "csj-f-2019-22222",
    numero: "SC 22222-2019",
    fecha: "2019-05-30",
    corte: "Corte Suprema de Justicia - Sala de Familia",
    magistrado: "Carlos Alberto Benavides",
    asunto: "Custodia y cuidado personal de menores",
    extracto: "En materia de custodia de menores, el interés superior del niño prevalece sobre cualquier otro interés. Los jueces deben privilegiar el entorno que garantice el desarrollo integral del menor.",
    decision: "El interés superior del menor es principio rector en procesos de familia. La custodia debe otorgarse a quien ofrezca mejores condiciones para el desarrollo físico, emocional y educativo del niño.",
    norma_citada: "Constitución art. 44; Código de Infancia y Adolescencia (Ley 1098/2006) art. 8"
  },
  {
    id: "csj-f-2021-33333",
    numero: "SC 33333-2021",
    fecha: "2021-09-14",
    corte: "Corte Suprema de Justicia - Sala de Familia",
    magistrado: "Hector Manuel Durán",
    asunto: "Cuota alimentaria y capacidad económica",
    extracto: "La cuota alimentaria debe fijarse en proporción a las necesidades del alimentista y la capacidad económica del alimentante. Incluye alimentación, educación, salud, vivienda y recreación.",
    decision: "El juez debe fijar la cuota alimentaria considerando tanto las necesidades probadas del menor como la capacidad económica real del obligado, sin que pueda fijarse por debajo del mínimo vital del alimentista.",
    norma_citada: "Código de Infancia y Adolescencia art. 24; Constitución art. 44"
  },

  // ========== ADMINISTRATIVO ==========
  {
    id: "ce-se1-2020-44444",
    numero: "11001-03-15-000-2020-00444-01",
    fecha: "2020-10-05",
    corte: "Consejo de Estado - Sección Primera",
    magistrado: "Roberto Augusto Serrato Valdés",
    asunto: "Nulidad de acto administrativo por violación al debido proceso",
    extracto: "Todo acto administrativo debe respetar el debido proceso. La falta de notificación personal al interesado vicia de nulidad el acto, pues impide el ejercicio del derecho de defensa.",
    decision: "La notificación personal es requisito de validez del acto administrativo. Su omisión configura causal de nulidad por violación al debido proceso administrativo.",
    norma_citada: "CPACA (Ley 1437/2011) arts. 67, 68; Constitución art. 29"
  },
  {
    id: "ce-se2-2019-55555",
    numero: "11001-03-15-000-2019-00555-01",
    fecha: "2019-08-20",
    corte: "Consejo de Estado - Sección Segunda",
    magistrado: "William Zambrano Cetina",
    asunto: "Reparación directa por falla en el servicio público",
    extracto: "El Estado responde patrimonialmente por los daños antijurídicos que le sean imputables, causados por la acción o la omisión de las autoridades públicas. La falla en el servicio se configura cuando el servicio no presta las condiciones de eficiencia y continuidad debidas.",
    decision: "Para configurar la responsabilidad del Estado por falla en el servicio se requiere: (1) existencia de un servicio a cargo del Estado, (2) falla en su prestación, (3) daño antijurídico, y (4) nexo causal.",
    norma_citada: "Constitución art. 90; Ley 270/1996"
  },
  {
    id: "ce-se3-2021-66666",
    numero: "11001-03-15-000-2021-00666-01",
    fecha: "2021-04-12",
    corte: "Consejo de Estado - Sección Tercera",
    magistrado: "Stella Conto Díaz",
    asunto: "Responsabilidad contractual del Estado",
    extracto: "En los contratos estatales, el Estado responde por el incumplimiento de sus obligaciones contractuales. El contratista tiene derecho a la indemnización de perjuicios cuando la entidad no cumple oportunamente sus obligaciones.",
    decision: "El incumplimiento contractual de la entidad estatal genera responsabilidad contractual. El contratista puede solicitar la indemnización de perjuicios moratorios y compensatorios.",
    norma_citada: "Ley 80/1993 arts. 4, 5, 14; Estatuto General de Contratación"
  },

  // ========== CONSTITUCIONAL ==========
  {
    id: "cc-c-2020-77777",
    numero: "C-777/20",
    fecha: "2020-12-03",
    corte: "Corte Constitucional",
    magistrado: "Alejandro Linares Cantillo",
    asunto: "Control de constitucionalidad de reforma tributaria",
    extracto: "El principio de progresividad tributaria exige que la carga fiscal aumente proporcionalmente con la capacidad económica del contribuyente. Las reformas tributarias regresivas que afecten el mínimo vital son inconstitucionales.",
    decision: "Declara exequible el artículo demandado con condición de que se interprete de conformidad con el principio de progresividad y la protección del mínimo vital de los contribuyentes.",
    norma_citada: "Constitución arts. 95, 363; Estatuto Tributario"
  },
  {
    id: "cc-c-2019-88888",
    numero: "C-888/19",
    fecha: "2019-06-18",
    corte: "Corte Constitucional",
    magistrado: "Gloria Stella Ortiz Delgado",
    asunto: "Derecho al mínimo vital y embargabilidad de la pensión",
    extracto: "La pensión de jubilación es inembargable hasta el monto necesario para garantizar el mínimo vital del pensionado. Solo puede embargarse el excedente que supere dicho mínimo, en los porcentajes que establece la ley.",
    decision: "El mínimo vital del pensionado es intangible. El embargo de mesadas pensionales solo procede sobre el excedente del mínimo vital, respetando los topes legales.",
    norma_citada: "Constitución arts. 13, 48, 53; CGP art. 533"
  },

  // ========== COMERCIAL ==========
  {
    id: "csj-sc-2020-99999",
    numero: "SC 99999-2020",
    fecha: "2020-11-25",
    corte: "Corte Suprema de Justicia - Sala de Casación Civil",
    magistrado: "Ariel Salazar Ramírez",
    asunto: "Insolvencia empresarial y reorganización",
    extracto: "El régimen de insolvencia empresarial busca preservar la empresa como fuente de producción y empleo. La reorganización empresarial permite al deudor negociar con sus acreedores un acuerdo de pago que evite la liquidación.",
    decision: "El proceso de reorganización empresarial es preferente sobre la liquidación. El juez debe privilegiar la continuidad de la empresa cuando sea viable económica y financieramente.",
    norma_citada: "Ley 1116/2006 arts. 1, 12, 13; Código de Comercio art. 210"
  },
  {
    id: "csj-sc-2019-10101",
    numero: "SC 10101-2019",
    fecha: "2019-04-10",
    corte: "Corte Suprema de Justicia - Sala de Casación Civil",
    magistrado: "Álvaro Torres Colmenares",
    asunto: "Responsabilidad del administrador de sociedad comercial",
    extracto: "Los administradores de sociedades comerciales responden solidariamente por los perjuicios que causen a la sociedad, a los socios o a terceros, por dolo o culpa grave en el ejercicio de sus funciones.",
    decision: "La responsabilidad del administrador requiere: (1) conducta dolosa o culposa en grado grave, (2) perjuicio demostrable, y (3) nexo causal. La carga de la prueba corresponde al demandante.",
    norma_citada: "Código de Comercio art. 200; Ley 222/1995 art. 25"
  },

  // ========== PENAL ==========
  {
    id: "csj-sp-2020-20202",
    numero: "SP 20202-2020",
    fecha: "2020-09-08",
    corte: "Corte Suprema de Justicia - Sala de Casación Penal",
    magistrado: "Luis Antonio Hernández Barón",
    asunto: "Principio de favorabilidad en materia penal",
    extracto: "En materia penal rige el principio de favorabilidad: cuando coexistan dos o más normas aplicables al mismo caso, se aplicará la más favorable al reo, incluso si la norma anterior ya fue derogada.",
    decision: "El principio de favorabilidad es de aplicación obligatoria en materia penal. El juez debe comparar las normas vigentes al momento del hecho y al momento del juzgamiento, aplicando la más beneficiosa para el procesado.",
    norma_citada: "Constitución art. 29; Código Penal art. 2; CP art. 16"
  },
  {
    id: "csj-sp-2021-30303",
    numero: "SP 30303-2021",
    fecha: "2021-02-25",
    corte: "Corte Suprema de Justicia - Sala de Casación Penal",
    magistrado: "Eugenio Fernández Carlier",
    asunto: "Cadena de custodia y prueba ilícita",
    extracto: "La cadena de custodia es el sistema de control y seguimiento que se aplica a los indicios, evidencias, elementos materiales probatorios y pruebas físicas. Su ruptura puede generar la exclusión de la prueba por violación al debido proceso.",
    decision: "La ruptura de la cadena de custodia sin justificación válida genera la exclusión de la prueba. El juez debe verificar que se haya mantenido la integridad del elemento desde su hallazgo hasta su presentación en juicio.",
    norma_citada: "Ley 906/2004 arts. 254, 255, 256; Constitución art. 29"
  },
];

async function seed() {
  console.log("🌱 Iniciando seed de jurisprudencia por área...\n");

  let insertados = 0;
  let errores = 0;

  for (const sentencia of sentencias) {
    try {
      await db.execute({
        sql: `INSERT OR IGNORE INTO sentencias (id, numero, fecha, corte, magistrado, asunto, extracto, decision, norma_citada) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          sentencia.id,
          sentencia.numero,
          sentencia.fecha,
          sentencia.corte,
          sentencia.magistrado,
          sentencia.asunto,
          sentencia.extracto,
          sentencia.decision,
          sentencia.norma_citada,
        ],
      });
      insertados++;
      console.log(`✅ ${sentencia.numero} - ${sentencia.asunto.substring(0, 50)}...`);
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