import "dotenv/config";
import path from "path";
import { config } from "dotenv";
config({ path: path.resolve(process.cwd(), ".env.local") });

import { getDb } from "../src/lib/turso";
import { v4 as uuidv4 } from "uuid";

const glosarioCritico = [
  // DERECHO CONSTITUCIONAL
  {
    termino: "Estado Social de Derecho",
    definicion: "Modelo de organización política donde el Estado no solo garantiza derechos formales sino que adopta medidas positivas para hacer efectivos los derechos materiales de los ciudadanos, especialmente de los grupos en situación de vulnerabilidad. Colombia es un Estado Social de Derecho según el artículo 1 de la Constitución de 1991.",
    area: "Constitucional",
    sinonimos: "Estado social, Estado de bienestar, Constitucionalismo social",
  },
  {
    termino: "Bloque de Constitucionalidad",
    definicion: "Conjunto de normas y principios que, sin estar formalmente en el texto constitucional, tienen rango constitucional por remisión expresa de la Constitución o por ser parte del corpus iuris de derechos humanos. Incluye tratados internacionales de derechos humanos ratificados por Colombia.",
    area: "Constitucional",
    sinonimos: "Bloque constitucional, Corpus constitucional, Normas de rango constitucional",
  },
  {
    termino: "Control de Constitucionalidad",
    definicion: "Mecanismo de verificación de la conformidad de las normas jurídicas con la Constitución Política. En Colombia lo ejerce principalmente la Corte Constitucional mediante la acción pública de inconstitucionalidad y la revisión de tutelas.",
    area: "Constitucional",
    sinonimos: "Control constitucional, Revisión constitucional, Fiscalización constitucional",
  },
  {
    termino: "Derechos Fundamentales",
    definicion: "Derechos inherentes a la persona humana, reconocidos y protegidos por la Constitución, que gozan de máxima garantía jurídica. Son de aplicación inmediata, irrenunciables, inalienables e imprescriptibles. Incluyen derecho a la vida, dignidad, igualdad, libertad, entre otros.",
    area: "Constitucional",
    sinonimos: "Derechos humanos constitucionales, Derechos de primera generación, Derechos esenciales",
  },
  {
    termino: "Acción de Tutela",
    definicion: "Mecanismo judicial de protección inmediata de derechos fundamentales cuando resulten vulnerados o amenazados por la acción u omisión de cualquier autoridad pública o particular. Procede cuando no existe otro medio de defensa judicial, salvo para evitar un perjuicio irremediable.",
    area: "Constitucional",
    sinonimos: "Tutela, Amparo constitucional, Protección de derechos fundamentales",
  },
  {
    termino: "Estado de Cosas Inconstitucional",
    definicion: "Declaración judicial que reconoce la existencia de una violación masiva y sistemática de derechos fundamentales, donde las estructuras institucionales son insuficientes para protegerlos. Genera órdenes estructurales al Estado para implementar políticas públicas integrales.",
    area: "Constitucional",
    sinonimos: "ECI, Inconstitucionalidad estructural, Violación sistemática de derechos",
  },

  // DERECHO PENAL
  {
    termino: "Tipicidad",
    definicion: "Elemento del delito que consiste en la adecuación de la conducta humana a la descripción abstracta contenida en la norma penal. Es el primer filtro de la teoría del delito: una conducta solo es punible si está descrita expresamente en la ley como delito o falta.",
    area: "Penal",
    sinonimos: "Tipo penal, Adecuación típica, Encuadramiento legal",
  },
  {
    termino: "Antijuridicidad",
    definicion: "Segundo elemento del delito que implica la contradicción entre la conducta típica y el ordenamiento jurídico. Una conducta es antijurídica cuando lesiona o pone en peligro un bien jurídico tutelado sin estar justificada por una causal de justificación como legítima defensa o estado de necesidad.",
    area: "Penal",
    sinonimos: "Ilícito penal, Contrariedad al derecho, Lesión al bien jurídico",
  },
  {
    termino: "Culpabilidad",
    definicion: "Tercer elemento del delito que consiste en la reprochabilidad de la conducta al autor. Requiere imputabilidad (capacidad de entender y querer), conocimiento de la antijuridicidad y exigibilidad de otra conducta. Sin culpabilidad no hay pena, según el principio 'nullum crimen sine culpa'.",
    area: "Penal",
    sinonimos: "Reprochabilidad, Imputación subjetiva, Responsabilidad penal",
  },
  {
    termino: "Principio de Legalidad",
    definicion: "Principio fundamental del derecho penal que establece que nadie puede ser juzgado ni sancionado por conductas que no estén descritas expresamente en la ley como delito. Implica prohibición de analogía in malam partem, irretroactividad de la ley penal desfavorable y taxatividad de los tipos penales.",
    area: "Penal",
    sinonimos: "Nullum crimen sine lege, Reserva legal penal, Taxatividad",
  },
  {
    termino: "Presunción de Inocencia",
    definicion: "Derecho fundamental que establece que toda persona se considera inocente hasta que se demuestre su culpabilidad en un proceso judicial con todas las garantías del debido proceso. La carga de la prueba recae sobre la acusación y la duda favorece al acusado (in dubio pro reo).",
    area: "Penal",
    sinonimos: "Inocencia hasta prueba en contrario, In dubio pro reo, Estado de inocencia",
  },
  {
    termino: "Cadena de Custodia",
    definicion: "Procedimiento controlado y documentado para manejar evidencias físicas desde su hallazgo hasta su presentación en juicio. Garantiza la autenticidad, integridad y trazabilidad de los elementos materiales probatorios. Su ruptura puede generar la exclusión de la prueba.",
    area: "Penal",
    sinonimos: "Custodia de evidencia, Trazabilidad probatoria, Manejo de EMP",
  },

  // DERECHO CIVIL
  {
    termino: "Buena Fe",
    definicion: "Principio jurídico que implica actuar con honestidad, lealtad y rectitud en las relaciones jurídicas. En derecho civil se presume la buena fe (art. 83 Constitución). La buena fe exenta de responsabilidad en ciertos casos y es requisito para la usucapión extraordinaria.",
    area: "Civil",
    sinonimos: "Fe pública, Honestidad contractual, Lealtad procesal",
  },
  {
    termino: "Usucapión",
    definicion: "Modo de adquirir el dominio de bienes corporales raíces o muebles mediante la posesión material durante el tiempo determinado por la ley. Puede ser ordinaria (5 años con justo título y buena fe) o extraordinaria (10 años sin requisitos adicionales).",
    area: "Civil",
    sinonimos: "Prescripción adquisitiva, Adquisición por posesión, Prescripción adquisitiva de dominio",
  },
  {
    termino: "Fuerza Mayor",
    definicion: "Evento imprevisible, irresistible y externo que impide el cumplimiento de una obligación. Exime de responsabilidad contractual y extracontractual. Ejemplos: terremotos, inundaciones, guerras. Se distingue del caso fortuito en que la fuerza mayor proviene de la naturaleza.",
    area: "Civil",
    sinonimos: "Caso fortuito, Evento irresistible, Hecho de Dios",
  },
  {
    termino: "Responsabilidad Civil",
    definicion: "Obligación de reparar el daño causado a otro. Puede ser contractual (incumplimiento de obligaciones pactadas) o extracontractual (daño causado sin vínculo contractual). Requiere daño, conducta, nexo causal y factor de atribución (culpa o riesgo).",
    area: "Civil",
    sinonimos: "Responsabilidad patrimonial, Obligación de reparar, Indemnización de perjuicios",
  },
  {
    termino: "Nulidad",
    definicion: "Sanción jurídica que priva de efectos a un acto o contrato por vicios en su formación. Puede ser absoluta (cuando viola normas de orden público) o relativa (cuando viola normas de interés particular). La nulidad absoluta no se sana por ratificación; la relativa sí.",
    area: "Civil",
    sinonimos: "Invalidez, Ineficacia, Vicio del acto jurídico",
  },
  {
    termino: "Servidumbre",
    definicion: "Gravamen impuesto sobre un inmueble (predio sirviente) en beneficio de otro inmueble perteneciente a distinto dueño (predio dominante). Puede ser de tránsito, aguas, vistas, luz, etc. Se constituye por título, por destino del padre de familia o por prescripción.",
    area: "Civil",
    sinonimos: "Gravamen predial, Servidumbre predial, Derecho real de goce",
  },

  // DERECHO LABORAL
  {
    termino: "Contrato de Trabajo",
    definicion: "Acuerdo por el cual una persona natural se obliga a prestar un servicio personal a otra (natural o jurídica) bajo continuada dependencia o subordinación y mediante remuneración. Puede ser a término fijo, indefinido, por obra o labor, o de aprendizaje.",
    area: "Laboral",
    sinonimos: "Vínculo laboral, Relación de trabajo, Contrato laboral",
  },
  {
    termino: "Prestaciones Sociales",
    definicion: "Derechos económicos que el empleador debe reconocer al trabajador como contraprestación diferida del servicio. Incluyen: cesantías, intereses de cesantías, prima de servicios, vacaciones, auxilio de transporte y dotación. Son irrenunciables e inembargables.",
    area: "Laboral",
    sinonimos: "Beneficios laborales, Derechos económicos del trabajador, Prestaciones legales",
  },
  {
    termino: "Estabilidad Laboral Reforzada",
    definicion: "Protección especial contra el despido que gozan trabajadores en situación de vulnerabilidad: madres en estado de embarazo o lactancia, personas con discapacidad, trabajadores con enfermedades graves, fuero sindical, y trabajadores próximos a pensionarse. Requiere permiso del Ministerio del Trabajo para despedir.",
    area: "Laboral",
    sinonimos: "Fuero de estabilidad, Protección contra despido, Estabilidad laboral especial",
  },
  {
    termino: "Liquidación",
    definicion: "Cálculo y pago de todas las prestaciones sociales y salarios pendientes al terminar la relación laboral. Incluye: saldo de salario, cesantías, intereses de cesantías, prima proporcional, vacaciones no disfrutadas e indemnización si aplica. Debe pagarse oportunamente so pena de sanción.",
    area: "Laboral",
    sinonimos: "Finiquito, Pago de liquidación, Cálculo de prestaciones",
  },
  {
    termino: "Acoso Laboral",
    definicion: "Conducta persistente y demostrable ejercida sobre un trabajador por parte de un empleador, jefe, compañero o subalterno, encaminada a infundir miedo, intimidación, terror y angustia, a causar perjuicio laboral, generar desmotivación o inducir la renuncia. Ley 1010 de 2006.",
    area: "Laboral",
    sinonimos: "Mobbing, Hostigamiento laboral, Violencia en el trabajo",
  },

  // DERECHO ADMINISTRATIVO
  {
    termino: "Acto Administrativo",
    definicion: "Declaración unilateral de voluntad emitida por una autoridad administrativa en ejercicio de función pública, destinada a producir efectos jurídicos individuales. Debe cumplir requisitos de competencia, objeto, causa, motivación y forma. Es ejecutorio y hace mérito ejecutivo.",
    area: "Administrativo",
    sinonimos: "Decisión administrativa, Resolución, Decreto",
  },
  {
    termino: "Silencio Administrativo",
    definicion: "Ficción jurídica que opera cuando la administración no responde un derecho de petición o solicitud dentro del término legal. Puede ser positivo (se entiende aceptada la solicitud) o negativo (se entiende negada). Permite al particular acudir a la vía judicial.",
    area: "Administrativo",
    sinonimos: "Silencio positivo, Silencio negativo, Respuesta ficta",
  },
  {
    termino: "Contratación Estatal",
    definicion: "Conjunto de actividades mediante las cuales las entidades públicas celebran contratos con particulares para el cumplimiento de sus fines. Se rige por principios de transparencia, economía, responsabilidad y equidad. Modalidades: licitación pública, selección abreviada, concurso de méritos, contratación directa.",
    area: "Administrativo",
    sinonimos: "Contratación pública, Contratos estatales, Contratación gubernamental",
  },
  {
    termino: "Responsabilidad Fiscal",
    definicion: "Responsabilidad que surge cuando una persona causa daño al patrimonio público por conducta dolosa o gravemente culposa. La ejerce la Contraloría General de la República mediante proceso de responsabilidad fiscal. Busca la recuperación del daño causado al erario.",
    area: "Administrativo",
    sinonimos: "Responsabilidad patrimonial del Estado, Daño al erario, Responsabilidad ante la Contraloría",
  },
  {
    termino: "Derecho de Petición",
    definicion: "Derecho fundamental de toda persona a presentar peticiones respetuosas a las autoridades por motivos de interés general o particular y a obtener pronta resolución. Términos: 15 días para peticiones generales, 10 días para documentos, 30 días para consultas. Ley 1755 de 2015.",
    area: "Administrativo",
    sinonimos: "Petición, Derecho de petición, Solicitud administrativa",
  },

  // DERECHO COMERCIAL
  {
    termino: "Persona Jurídica",
    definicion: "Ente ficticio creado por la ley o por voluntad de las personas, con capacidad para ser sujeto de derechos y obligaciones. Puede ser de derecho público (Estado, municipios) o privado (sociedades comerciales, asociaciones, fundaciones). Tiene patrimonio propio distinto al de sus miembros.",
    area: "Comercial",
    sinonimos: "Ente jurídico, Sociedad, Persona moral",
  },
  {
    termino: "Sociedad Anónima",
    definicion: "Tipo de sociedad comercial donde el capital está representado en acciones y los socios responden hasta el monto de sus aportes. Requiere mínimo 5 accionistas. Es la forma más utilizada para grandes empresas. Se rige por el Código de Comercio y la Superintendencia de Sociedades.",
    area: "Comercial",
    sinonimos: "S.A., Sociedad por acciones, Corporación",
  },
  {
    termino: "Insolvencia",
    definicion: "Estado de imposibilidad de pago de las obligaciones a su vencimiento. Puede ser de persona natural no comerciante (Ley 1564 de 2012) o de empresa (Ley 1116 de 2006). Permite procesos de reorganización, liquidación o negociación con acreedores para preservar la unidad productiva.",
    area: "Comercial",
    sinonimos: "Quiebra, Cesación de pagos, Insolvencia económica",
  },
];

async function main() {
  console.log("🚀 Iniciando seed de glosario crítico...");
  const db = getDb();

  let creadas = 0;
  let saltadas = 0;

  for (const termino of glosarioCritico) {
    try {
      // Verificar si ya existe
      const existe = await db.execute({
        sql: "SELECT id FROM glosario WHERE termino = ?",
        args: [termino.termino],
      });

      if (existe.rows.length > 0) {
        saltadas++;
        continue;
      }

      // Insertar término (ajustar columnas según estructura real)
      await db.execute({
        sql: `INSERT INTO glosario (id, termino, definicion, area, sinonimos) 
              VALUES (?, ?, ?, ?, ?)`,
        args: [
          uuidv4(),
          termino.termino,
          termino.definicion,
          termino.area,
          termino.sinonimos,
        ],
      });

      creadas++;
      console.log(`✅ ${termino.termino} (${termino.area})`);
    } catch (error) {
      console.error(`❌ Error con ${termino.termino}:`, error);
    }
  }

  console.log(`\n📊 Resumen:`);
  console.log(`   ✅ Creadas: ${creadas}`);
  console.log(`   ⏭️  Saltadas (ya existían): ${saltadas}`);
  console.log(`   📋 Total procesadas: ${glosarioCritico.length}`);
}

main().catch(console.error);