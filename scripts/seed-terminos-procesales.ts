import "dotenv/config";
import path from "path";
import { config } from "dotenv";
config({ path: path.resolve(process.cwd(), ".env.local") });

import { getDb } from "../src/lib/turso";
import { v4 as uuidv4 } from "uuid";

const terminosProcesales = [
  // PROCESOS ADMINISTRATIVOS
  {
    nombre: "Término para interponer acción de nulidad y restablecimiento del derecho",
    descripcion: "Plazo para demandar la nulidad de un acto administrativo y obtener el restablecimiento del derecho vulnerado.",
    dias: 120,
    tipo_dias: "calendario",
    tipo_proceso: "administrativo",
    norma_base: "Art. 136 Ley 1437 de 2011 (CPACA)",
    area: "Administrativo",
    aplicable_a: "Particular afectado por acto administrativo",
    consecuencia: "Caducidad de la acción. El acto administrativo queda en firme y no puede ser atacado judicialmente.",
  },
  {
    nombre: "Término para interponer acción de reparación directa",
    descripcion: "Plazo para demandar al Estado por daños antijurídicos causados por la acción u omisión de la administración.",
    dias: 120,
    tipo_dias: "calendario",
    tipo_proceso: "administrativo",
    norma_base: "Art. 142 Ley 1437 de 2011 (CPACA)",
    area: "Administrativo",
    aplicable_a: "Persona lesionada por actuación estatal",
    consecuencia: "Caducidad de la acción. Pérdida del derecho a la indemnización por daño antijurídico.",
  },
  {
    nombre: "Término para interponer acción popular",
    descripcion: "Plazo para solicitar la protección de derechos e intereses colectivos (ambiente, salud pública, moral administrativa, etc.).",
    dias: 0,
    tipo_dias: "no_aplica",
    tipo_proceso: "constitucional",
    norma_base: "Art. 5 Ley 472 de 1998",
    area: "Constitucional",
    aplicable_a: "Cualquier persona, entidad pública o privada",
    consecuencia: "La acción popular es IMPRESCRIPTIBLE. No hay término para interponerla.",
  },
  {
    nombre: "Término para interponer acción de grupo",
    descripcion: "Plazo para que un grupo de personas afectadas por un mismo hecho demande la reparación de daños.",
    dias: 120,
    tipo_dias: "calendario",
    tipo_proceso: "constitucional",
    norma_base: "Art. 12 Ley 1428 de 2010",
    area: "Constitucional",
    aplicable_a: "Grupo de mínimo 20 personas afectadas",
    consecuencia: "Caducidad de la acción. Pérdida del derecho a la indemnización colectiva.",
  },

  // PROCESOS DE FAMILIA
  {
    nombre: "Término para contestar demanda de divorcio",
    descripcion: "Plazo para que el cónyuge demandado responda a la demanda de divorcio o cesación de efectos civiles.",
    dias: 20,
    tipo_dias: "habiles",
    tipo_proceso: "familia",
    norma_base: "Art. 393 Ley 1564 de 2012 (CGP)",
    area: "Familia",
    aplicable_a: "Cónyuge demandado",
    consecuencia: "Se tienen por admitidos los hechos de la demanda (confesión ficta).",
  },
  {
    nombre: "Término para interponer recurso de apelación en proceso de familia",
    descripcion: "Plazo para impugnar la sentencia de primera instancia en procesos de familia.",
    dias: 5,
    tipo_dias: "habiles",
    tipo_proceso: "familia",
    norma_base: "Art. 328 Ley 1564 de 2012 (CGP)",
    area: "Familia",
    aplicable_a: "Cualquiera de las partes",
    consecuencia: "Pérdida del derecho a impugnar. La sentencia queda ejecutoriada.",
  },
  {
    nombre: "Término para demandar pensión alimenticia",
    descripcion: "Plazo para solicitar judicialmente el pago de cuota alimentaria a favor de hijos, cónyuge o padres.",
    dias: 0,
    tipo_dias: "no_aplica",
    tipo_proceso: "familia",
    norma_base: "Art. 411, 420 Código de la Infancia y Adolescencia",
    area: "Familia",
    aplicable_a: "Acreedor alimentario o su representante legal",
    consecuencia: "La acción de alimentos es IMPRESCRIPTIBLE. Puede demandarse en cualquier momento.",
  },
  {
    nombre: "Término para contestar demanda de custodia y cuidado personal",
    descripcion: "Plazo para que el progenitor demandado responda a la demanda de custodia de menores.",
    dias: 10,
    tipo_dias: "habiles",
    tipo_proceso: "familia",
    norma_base: "Art. 97 Ley 1098 de 2006",
    area: "Familia",
    aplicable_a: "Progenitor demandado",
    consecuencia: "El juez decide con base en el interés superior del menor, sin contradicción efectiva.",
  },

  // PROCESOS LABORALES
  {
    nombre: "Término para demandar por despido injusto",
    descripcion: "Plazo para solicitar la indemnización por terminación unilateral sin justa causa del contrato de trabajo.",
    dias: 36,
    tipo_dias: "calendario",
    tipo_proceso: "laboral",
    norma_base: "Art. 253 Código Sustantivo del Trabajo",
    area: "Laboral",
    aplicable_a: "Trabajador despedido",
    consecuencia: "Prescripción de la acción. Pérdida del derecho a la indemnización por despido.",
  },
  {
    nombre: "Término para reclamar prestaciones sociales",
    descripcion: "Plazo para demandar el pago de cesantías, prima, vacaciones e intereses no reconocidos al terminar el contrato.",
    dias: 36,
    tipo_dias: "calendario",
    tipo_proceso: "laboral",
    norma_base: "Art. 488 Código Sustantivo del Trabajo",
    area: "Laboral",
    aplicable_a: "Trabajador o sus herederos",
    consecuencia: "Prescripción trienal. Pérdida del derecho a reclamar las prestaciones.",
  },
  {
    nombre: "Término para demandar accidente de trabajo",
    descripcion: "Plazo para reclamar indemnización por accidente laboral o enfermedad profesional.",
    dias: 60,
    tipo_dias: "calendario",
    tipo_proceso: "laboral",
    norma_base: "Art. 253 Código Sustantivo del Trabajo, Ley 1562 de 2012",
    area: "Laboral",
    aplicable_a: "Trabajador accidentado o sus beneficiarios",
    consecuencia: "Prescripción. Pérdida del derecho a la indemnización plena de perjuicios.",
  },
  {
    nombre: "Término para interponer recurso de apelación laboral",
    descripcion: "Plazo para impugnar la sentencia de primera instancia en procesos laborales ordinarios.",
    dias: 3,
    tipo_dias: "habiles",
    tipo_proceso: "laboral",
    norma_base: "Art. 66 Código Procesal del Trabajo",
    area: "Laboral",
    aplicable_a: "Cualquiera de las partes",
    consecuencia: "Pérdida del derecho a impugnar. La sentencia queda ejecutoriada.",
  },

  // PROCESOS PENALES
  {
    nombre: "Término para interponer recurso de reposición en proceso penal",
    descripcion: "Plazo para solicitar que el mismo juez revoque o modifique su decisión.",
    dias: 3,
    tipo_dias: "habiles",
    tipo_proceso: "penal",
    norma_base: "Art. 463 Ley 906 de 2004",
    area: "Penal",
    aplicable_a: "Imputado, víctima o Ministerio Público",
    consecuencia: "Pérdida del derecho a impugnar la decisión.",
  },
  {
    nombre: "Término para interponer recurso de apelación en proceso penal",
    descripcion: "Plazo para impugnar decisiones del juez de conocimiento ante el superior jerárquico.",
    dias: 5,
    tipo_dias: "habiles",
    tipo_proceso: "penal",
    norma_base: "Art. 464 Ley 906 de 2004",
    area: "Penal",
    aplicable_a: "Imputado, víctima, Ministerio Público",
    consecuencia: "Pérdida del derecho a impugnar. La decisión queda en firme.",
  },
  {
    nombre: "Término para solicitar prescripción de la acción penal",
    descripcion: "Plazo máximo para que el Estado persiga penalmente un delito. Varía según la pena máxima del delito.",
    dias: 0,
    tipo_dias: "no_aplica",
    tipo_proceso: "penal",
    norma_base: "Art. 83, 84 Código Penal (Ley 599 de 2000)",
    area: "Penal",
    aplicable_a: "Imputado (puede solicitarla en cualquier etapa)",
    consecuencia: "La prescripción es IMPRESCRIPTIBLE como derecho del procesado. Se puede solicitar en cualquier momento.",
  },

  // PROCESOS DE EJECUCIÓN
  {
    nombre: "Término para oponer excepciones en proceso ejecutivo",
    descripcion: "Plazo para que el ejecutado se defienda contra un título ejecutivo (cheque, pagaré, sentencia).",
    dias: 10,
    tipo_dias: "habiles",
    tipo_proceso: "ejecutivo",
    norma_base: "Art. 442 Ley 1564 de 2012 (CGP)",
    area: "Procedimental",
    aplicable_a: "Ejecutado (deudor)",
    consecuencia: "Pérdida del derecho a oponer excepciones. Continúa el remate de bienes.",
  },
  {
    nombre: "Término para solicitar remate en proceso ejecutivo",
    descripcion: "Plazo para pedir que se subasten los bienes embargados cuando el deudor no paga.",
    dias: 15,
    tipo_dias: "habiles",
    tipo_proceso: "ejecutivo",
    norma_base: "Art. 455 Ley 1564 de 2012 (CGP)",
    area: "Procedimental",
    aplicable_a: "Ejecutante (acreedor)",
    consecuencia: "Pérdida del derecho a solicitar remate. El proceso puede terminar por desistimiento tácito.",
  },

  // PROCESOS SUCESORIOS
  {
    nombre: "Término para aceptar o repudiar herencia",
    descripcion: "Plazo para que los herederos manifiesten su voluntad de aceptar o rechazar la herencia.",
    dias: 0,
    tipo_dias: "no_aplica",
    tipo_proceso: "sucesorio",
    norma_base: "Art. 1003, 1004 Código Civil",
    area: "Civil",
    aplicable_a: "Herederos y legatarios",
    consecuencia: "La aceptación es IRREVOCABLE una vez hecha. No hay término fijo pero se requiere para iniciar la sucesión.",
  },
  {
    nombre: "Término para impugnar testamento",
    descripcion: "Plazo para solicitar la nulidad de un testamento por vicios en su formación.",
    dias: 10,
    tipo_dias: "habiles",
    tipo_proceso: "sucesorio",
    norma_base: "Art. 1224, 1225 Código Civil",
    area: "Civil",
    aplicable_a: "Herederos forzosos o legatarios",
    consecuencia: "Prescripción. El testamento queda en firme y se ejecuta según su contenido.",
  },

  // PROCESOS DE INSOLVENCIA
  {
    nombre: "Término para solicitar insolvencia de persona natural",
    descripcion: "Plazo para que un deudor no comerciante solicite el proceso de negociación de deudas.",
    dias: 0,
    tipo_dias: "no_aplica",
    tipo_proceso: "insolvencia",
    norma_base: "Art. 531 Ley 1564 de 2012 (CGP)",
    area: "Comercial",
    aplicable_a: "Deudor con 2 o más acreedores y obligaciones vencidas",
    consecuencia: "La solicitud puede hacerse EN CUALQUIER MOMENTO mientras exista mora.",
  },
  {
    nombre: "Término para interponer recurso de reposición en insolvencia empresarial",
    descripcion: "Plazo para impugnar decisiones del juez en procesos de reorganización o liquidación judicial.",
    dias: 3,
    tipo_dias: "habiles",
    tipo_proceso: "insolvencia",
    norma_base: "Art. 41 Ley 1116 de 2006",
    area: "Comercial",
    aplicable_a: "Deudor, acreedores o liquidador",
    consecuencia: "Pérdida del derecho a impugnar. La decisión queda en firme.",
  },

  // PROCESOS DE RESTITUCIÓN DE TIERRAS
  {
    nombre: "Término para solicitar restitución de tierras despojadas",
    descripcion: "Plazo para que campesinos despojados o desplazados soliciten la restitución de sus tierras.",
    dias: 0,
    tipo_dias: "no_aplica",
    tipo_proceso: "restitucion_tierras",
    norma_base: "Art. 2 Ley 1448 de 2011",
    area: "Agrario",
    aplicable_a: "Víctimas del despojo o desplazamiento forzado",
    consecuencia: "La solicitud puede hacerse EN CUALQUIER MOMENTO. No hay caducidad para víctimas del conflicto.",
  },

  // PROCESOS DE ARBITRAMENTO
  {
    nombre: "Término para solicitar nulidad de laudo arbitral",
    descripcion: "Plazo para impugnar la decisión de un tribunal de arbitramento ante la autoridad judicial.",
    dias: 10,
    tipo_dias: "habiles",
    tipo_proceso: "arbitramento",
    norma_base: "Art. 110 Ley 1563 de 2012",
    area: "Procedimental",
    aplicable_a: "Cualquiera de las partes en el arbitramento",
    consecuencia: "Pérdida del derecho a impugnar. El laudo queda en firme y es ejecutable.",
  },

  // PROCESOS DE DESALOJO
  {
    nombre: "Término para interponer recurso de apelación en proceso verbal sumario",
    descripcion: "Plazo para impugnar la sentencia en procesos verbales sumarios (desalojo, terminación de arrendamiento).",
    dias: 3,
    tipo_dias: "habiles",
    tipo_proceso: "verbal_sumario",
    norma_base: "Art. 429 Ley 1564 de 2012 (CGP)",
    area: "Procedimental",
    aplicable_a: "Arrendador o arrendatario",
    consecuencia: "Pérdida del derecho a impugnar. La sentencia queda ejecutoriada.",
  },
];

async function main() {
  console.log("🚀 Iniciando seed de términos procesales...");
  const db = getDb();

  let creadas = 0;
  let saltadas = 0;

  for (const termino of terminosProcesales) {
    try {
      // Verificar si ya existe (por nombre)
      const existe = await db.execute({
        sql: "SELECT id FROM terminos_procesales WHERE nombre = ?",
        args: [termino.nombre],
      });

      if (existe.rows.length > 0) {
        saltadas++;
        continue;
      }

      // Insertar con la estructura REAL de la tabla
      await db.execute({
        sql: `INSERT INTO terminos_procesales 
              (id, nombre, descripcion, dias, tipo_dias, tipo_proceso, norma_base, area, aplicable_a, consecuencia, activo, created_at) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          uuidv4(),
          termino.nombre,
          termino.descripcion,
          termino.dias,
          termino.tipo_dias,
          termino.tipo_proceso,
          termino.norma_base,
          termino.area,
          termino.aplicable_a,
          termino.consecuencia,
          1,
          new Date().toISOString(),
        ],
      });

      creadas++;
      console.log(`✅ ${termino.nombre} (${termino.dias} días ${termino.tipo_dias})`);
    } catch (error) {
      console.error(`❌ Error con ${termino.nombre}:`, error);
    }
  }

  console.log(`\n📊 Resumen:`);
  console.log(`   ✅ Creadas: ${creadas}`);
  console.log(`   ⏭️  Saltadas (ya existían): ${saltadas}`);
  console.log(`   📋 Total procesadas: ${terminosProcesales.length}`);
}

main().catch(console.error);