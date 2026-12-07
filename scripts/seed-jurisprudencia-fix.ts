import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const sentencias = [
  { id: "csj-sl-2019-12345", numero: "SL 12345-2019", fecha: "2019-03-15", corte: "Corte Suprema de Justicia - Sala Laboral", magistrado: "Rigoberto Echeverri Bueno", asunto: "Liquidación de prestaciones sociales y auxilio de cesantías", extracto: "El auxilio de cesantías es una prestación social que se causa por cada año de servicio. Su pago procede al momento de la terminación del contrato.", decision: "Las cesantías son prestaciones sociales irrenunciables que deben liquidarse al terminar la relación laboral.", norma_citada: "CST arts. 99, 100, 101; Ley 50/1990 art. 42", fuente: "Gaceta Judicial" },
  { id: "csj-sl-2020-54321", numero: "SL 54321-2020", fecha: "2020-07-22", corte: "Corte Suprema de Justicia - Sala Laboral", magistrado: "Rigoberto Echeverri Bueno", asunto: "Prescripción de acciones laborales", extracto: "Las acciones laborales prescriben en tres años, contados desde el momento en que se hace exigible la obligación.", decision: "La prescripción trienal de las acciones laborales opera de pleno derecho. El juez debe declararla de oficio.", norma_citada: "CST art. 488", fuente: "Gaceta Judicial" },
  { id: "csj-sl-2018-11223", numero: "SL 11223-2018", fecha: "2018-11-08", corte: "Corte Suprema de Justicia - Sala Laboral", magistrado: "Luis Gabriel Miranda Buelvas", asunto: "Contrato realidad vs contrato de prestación de servicios", extracto: "Cuando bajo la denominación de contrato de prestación de servicios se encubre una relación laboral, el juez debe declarar la existencia del contrato de trabajo.", decision: "Primacía de la realidad sobre las formas. Si existen los tres elementos del contrato de trabajo, se configura la relación laboral.", norma_citada: "CST arts. 22, 23, 24; Constitución art. 53", fuente: "Gaceta Judicial" },
  { id: "csj-f-2020-11111", numero: "SC 11111-2020", fecha: "2020-02-18", corte: "Corte Suprema de Justicia - Sala de Familia", magistrado: "Ariel Salazar Ramírez", asunto: "Sociedad patrimonial entre compañeros permanentes", extracto: "La sociedad patrimonial entre compañeros permanentes se forma automáticamente después de dos años de convivencia.", decision: "Transcurridos dos años de convivencia, se presume la existencia de sociedad patrimonial.", norma_citada: "Ley 54/1990 arts. 1, 2, 3", fuente: "Gaceta Judicial" },
  { id: "csj-f-2019-22222", numero: "SC 22222-2019", fecha: "2019-05-30", corte: "Corte Suprema de Justicia - Sala de Familia", magistrado: "Carlos Alberto Benavides", asunto: "Custodia y cuidado personal de menores", extracto: "En materia de custodia de menores, el interés superior del niño prevalece sobre cualquier otro interés.", decision: "El interés superior del menor es principio rector en procesos de familia.", norma_citada: "Constitución art. 44; Ley 1098/2006 art. 8", fuente: "Gaceta Judicial" },
  { id: "csj-f-2021-33333", numero: "SC 33333-2021", fecha: "2021-09-14", corte: "Corte Suprema de Justicia - Sala de Familia", magistrado: "Hector Manuel Durán", asunto: "Cuota alimentaria y capacidad económica", extracto: "La cuota alimentaria debe fijarse en proporción a las necesidades del alimentista y la capacidad económica del alimentante.", decision: "El juez debe fijar la cuota alimentaria considerando las necesidades del menor y la capacidad económica real del obligado.", norma_citada: "Ley 1098/2006 art. 24; Constitución art. 44", fuente: "Gaceta Judicial" },
  { id: "ce-se1-2020-44444", numero: "11001-03-15-000-2020-00444-01", fecha: "2020-10-05", corte: "Consejo de Estado - Sección Primera", magistrado: "Roberto Augusto Serrato Valdés", asunto: "Nulidad de acto administrativo por violación al debido proceso", extracto: "Todo acto administrativo debe respetar el debido proceso. La falta de notificación personal vicia de nulidad el acto.", decision: "La notificación personal es requisito de validez del acto administrativo. Su omisión configura causal de nulidad.", norma_citada: "Ley 1437/2011 arts. 67, 68; Constitución art. 29", fuente: "Semanario Judicial" },
  { id: "ce-se2-2019-55555", numero: "11001-03-15-000-2019-00555-01", fecha: "2019-08-20", corte: "Consejo de Estado - Sección Segunda", magistrado: "William Zambrano Cetina", asunto: "Reparación directa por falla en el servicio público", extracto: "El Estado responde patrimonialmente por los daños antijurídicos causados por la acción u omisión de las autoridades públicas.", decision: "Para configurar la responsabilidad del Estado por falla en el servicio se requiere: servicio a cargo del Estado, falla, daño y nexo causal.", norma_citada: "Constitución art. 90; Ley 270/1996", fuente: "Semanario Judicial" },
  { id: "ce-se3-2021-66666", numero: "11001-03-15-000-2021-00666-01", fecha: "2021-04-12", corte: "Consejo de Estado - Sección Tercera", magistrado: "Stella Conto Díaz", asunto: "Responsabilidad contractual del Estado", extracto: "En los contratos estatales, el Estado responde por el incumplimiento de sus obligaciones contractuales.", decision: "El incumplimiento contractual de la entidad estatal genera responsabilidad contractual con derecho a indemnización.", norma_citada: "Ley 80/1993 arts. 4, 5, 14", fuente: "Semanario Judicial" },
  { id: "cc-c-2020-77777", numero: "C-777/20", fecha: "2020-12-03", corte: "Corte Constitucional", magistrado: "Alejandro Linares Cantillo", asunto: "Control de constitucionalidad de reforma tributaria", extracto: "El principio de progresividad tributaria exige que la carga fiscal aumente proporcionalmente con la capacidad económica.", decision: "Declara exequible el artículo con condición de interpretación conforme al principio de progresividad.", norma_citada: "Constitución arts. 95, 363; Estatuto Tributario", fuente: "Gaceta Constitucional" },
  { id: "cc-c-2019-88888", numero: "C-888/19", fecha: "2019-06-18", corte: "Corte Constitucional", magistrado: "Gloria Stella Ortiz Delgado", asunto: "Derecho al mínimo vital y embargabilidad de la pensión", extracto: "La pensión de jubilación es inembargable hasta el monto necesario para garantizar el mínimo vital del pensionado.", decision: "El mínimo vital del pensionado es intangible. El embargo solo procede sobre el excedente del mínimo vital.", norma_citada: "Constitución arts. 13, 48, 53; CGP art. 533", fuente: "Gaceta Constitucional" },
  { id: "csj-sc-2020-99999", numero: "SC 99999-2020", fecha: "2020-11-25", corte: "Corte Suprema de Justicia - Sala de Casación Civil", magistrado: "Ariel Salazar Ramírez", asunto: "Insolvencia empresarial y reorganización", extracto: "El régimen de insolvencia empresarial busca preservar la empresa como fuente de producción y empleo.", decision: "El proceso de reorganización empresarial es preferente sobre la liquidación cuando sea viable.", norma_citada: "Ley 1116/2006 arts. 1, 12, 13; Código de Comercio art. 210", fuente: "Gaceta Judicial" },
  { id: "csj-sc-2019-10101", numero: "SC 10101-2019", fecha: "2019-04-10", corte: "Corte Suprema de Justicia - Sala de Casación Civil", magistrado: "Álvaro Torres Colmenares", asunto: "Responsabilidad del administrador de sociedad comercial", extracto: "Los administradores de sociedades comerciales responden solidariamente por los perjuicios que causen por dolo o culpa grave.", decision: "La responsabilidad del administrador requiere conducta dolosa o culposa grave, perjuicio y nexo causal.", norma_citada: "Código de Comercio art. 200; Ley 222/1995 art. 25", fuente: "Gaceta Judicial" },
  { id: "csj-sp-2020-20202", numero: "SP 20202-2020", fecha: "2020-09-08", corte: "Corte Suprema de Justicia - Sala de Casación Penal", magistrado: "Luis Antonio Hernández Barón", asunto: "Principio de favorabilidad en materia penal", extracto: "En materia penal rige el principio de favorabilidad: se aplicará la norma más favorable al reo.", decision: "El principio de favorabilidad es de aplicación obligatoria en materia penal.", norma_citada: "Constitución art. 29; Código Penal art. 2", fuente: "Gaceta Judicial" },
  { id: "csj-sp-2021-30303", numero: "SP 30303-2021", fecha: "2021-02-25", corte: "Corte Suprema de Justicia - Sala de Casación Penal", magistrado: "Eugenio Fernández Carlier", asunto: "Cadena de custodia y prueba ilícita", extracto: "La cadena de custodia es el sistema de control y seguimiento de indicios y evidencias. Su ruptura puede generar la exclusión de la prueba.", decision: "La ruptura de la cadena de custodia sin justificación válida genera la exclusión de la prueba.", norma_citada: "Ley 906/2004 arts. 254, 255, 256; Constitución art. 29", fuente: "Gaceta Judicial" },
];

async function seed() {
  console.log("🌱 Iniciando seed de jurisprudencia (fix con fuente)...\n");

  let insertados = 0;
  let existentes = 0;
  let errores = 0;

  for (const s of sentencias) {
    try {
      // Verificar si ya existe
      const check = await db.execute({
        sql: "SELECT id FROM sentencias WHERE id = ?",
        args: [s.id],
      });

      if (check.rows.length > 0) {
        console.log(`⏭️  ${s.numero} - Ya existe`);
        existentes++;
        continue;
      }

      // Insertar con campo fuente
      await db.execute({
        sql: `INSERT INTO sentencias (id, numero, fecha, corte, magistrado, asunto, extracto, decision, norma_citada, fuente) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [s.id, s.numero, s.fecha, s.corte, s.magistrado, s.asunto, s.extracto, s.decision, s.norma_citada, s.fuente],
      });
      insertados++;
      console.log(`✅ ${s.numero} - ${s.asunto.substring(0, 50)}...`);
    } catch (error: any) {
      errores++;
      console.error(`❌ Error en ${s.id}: ${error.message}`);
    }
  }

  console.log(`\n🎉 Seed completado!`);
  console.log(`   ✅ Insertados: ${insertados}`);
  console.log(`   ⏭️  Ya existían: ${existentes}`);
  console.log(`   ❌ Errores: ${errores}`);

  const result = await db.execute("SELECT COUNT(*) as total FROM sentencias");
  console.log(`\n⚖️ Total de sentencias en la base: ${result.rows[0].total}`);

  process.exit(0);
}

seed().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});