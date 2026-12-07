import "dotenv/config";
import path from "path";
import { config } from "dotenv";
config({ path: path.resolve(process.cwd(), ".env.local") });

import { getDb } from "../src/lib/turso";
import { v4 as uuidv4 } from "uuid";

const normasCriticass = [
  // Código General del Proceso (Ley 1564 de 2012) - Artículos clave
  {
    tipo: "ley",
    numero: "1564",
    anio: 2012,
    articulo: "1",
    titulo: "Objeto y ámbito de aplicación",
    contenido: "El presente código regula el proceso civil en Colombia. Sus disposiciones son aplicables a todos los procesos judiciales de la jurisdicción ordinaria, salvo las excepciones legales.",
    materia: "Procedimental",
    fuente: "Ley 1564 de 2012",
  },
  {
    tipo: "ley",
    numero: "1564",
    anio: 2012,
    articulo: "39",
    titulo: "Terminación anormal del proceso",
    contenido: "El proceso termina anormalmente por: 1. Desistimiento. 2. Allanamiento. 3. Conciliación. 4. Transacción. 5. Caducidad de la instancia. 6. Imposibilidad de continuar el proceso por fuerza mayor o caso fortuito.",
    materia: "Procedimental",
    fuente: "Ley 1564 de 2012",
  },
  {
    tipo: "ley",
    numero: "1564",
    anio: 2012,
    articulo: "106",
    titulo: "Requisitos de la demanda",
    contenido: "La demanda deberá contener: 1. La designación del juez competente. 2. El nombre y domicilio del demandante y del demandado. 3. Los hechos en que se funda la pretensión. 4. Las pretensiones. 5. Los fundamentos de derecho.",
    materia: "Procedimental",
    fuente: "Ley 1564 de 2012",
  },
  {
    tipo: "ley",
    numero: "1564",
    anio: 2012,
    articulo: "304",
    titulo: "Sentencia de primera instancia",
    contenido: "La sentencia de primera instancia deberá contener: 1. La designación del juez y del lugar. 2. La identificación de las partes. 3. La relación sucinta de los hechos. 4. Las consideraciones. 5. La parte resolutiva.",
    materia: "Procedimental",
    fuente: "Ley 1564 de 2012",
  },
  {
    tipo: "ley",
    numero: "1564",
    anio: 2012,
    articulo: "314",
    titulo: "Apelación",
    contenido: "Contra las sentencias de primera instancia procede el recurso de apelación, salvo las excepciones legales. El término para interponerlo es de diez (10) días.",
    materia: "Procedimental",
    fuente: "Ley 1564 de 2012",
  },

  // Código de Comercio (Decreto 410 de 1971) - Artículos clave
  {
    tipo: "decreto",
    numero: "410",
    anio: 1971,
    articulo: "98",
    titulo: "Sociedades comerciales",
    contenido: "Se reputan comerciales todas las sociedades que se formen para la ejecución de actos, empresas u operaciones mercantiles. Las sociedades comerciales se constituyen por escritura pública.",
    materia: "Comercial",
    fuente: "Decreto 410 de 1971",
  },
  {
    tipo: "decreto",
    numero: "410",
    anio: 1971,
    articulo: "100",
    titulo: "Tipos de sociedades",
    contenido: "Las sociedades comerciales pueden ser: 1. En nombre colectivo. 2. En comandita simple. 3. De responsabilidad limitada. 4. Anónimas. 5. En comandita por acciones.",
    materia: "Comercial",
    fuente: "Decreto 410 de 1971",
  },
  {
    tipo: "decreto",
    numero: "410",
    anio: 1971,
    articulo: "2185",
    titulo: "Contrato de compraventa mercantil",
    contenido: "La compraventa es un contrato en que una parte se obliga a transmitir la propiedad de una cosa y la otra a pagar su precio. El contrato de compraventa será mercantil cuando tenga por objeto cosas mercantiles.",
    materia: "Comercial",
    fuente: "Decreto 410 de 1971",
  },

  // Leyes recientes importantes
  {
    tipo: "ley",
    numero: "2156",
    anio: 2021,
    articulo: "1",
    titulo: "Reforma a la administración de justicia",
    contenido: "Objeto de la reforma: Modernizar la administración de justicia, fortalecer el acceso a la justicia, mejorar la eficiencia del sistema judicial y garantizar la tutela judicial efectiva.",
    materia: "Constitucional",
    fuente: "Ley 2156 de 2021",
  },
  {
    tipo: "ley",
    numero: "2277",
    anio: 2022,
    articulo: "1",
    titulo: "Reforma tributaria para la igualdad y la justicia social",
    contenido: "Objeto: Establecer medidas de justicia tributaria, fortalecer las finanzas públicas, promover la formalización empresarial y combatir la evasión y elusión fiscal.",
    materia: "Tributario",
    fuente: "Ley 2277 de 2022",
  },
  {
    tipo: "ley",
    numero: "2349",
    anio: 2024,
    articulo: "1",
    titulo: "Reforma pensional",
    contenido: "Objeto: Reformar el sistema pensional colombiano para garantizar la sostenibilidad fiscal, ampliar la cobertura pensional y mejorar las condiciones de los pensionados.",
    materia: "Laboral",
    fuente: "Ley 2349 de 2024",
  },

  // Código de la Infancia y Adolescencia
  {
    tipo: "ley",
    numero: "1098",
    anio: 2006,
    articulo: "7",
    titulo: "Interés superior del niño",
    contenido: "El interés superior de los niños, las niñas y los adolescentes prevalece sobre los derechos de los demás. En caso de conflicto entre dos o más disposiciones legales, se aplicará la que sea más favorable al niño.",
    materia: "Familia",
    fuente: "Ley 1098 de 2006",
  },
  {
    tipo: "ley",
    numero: "1098",
    anio: 2006,
    articulo: "99",
    titulo: "Restablecimiento de derechos",
    contenido: "El restablecimiento de los derechos de los niños, las niñas y los adolescentes es el conjunto de actuaciones administrativas y judiciales encaminadas a garantizar el ejercicio efectivo de sus derechos.",
    materia: "Familia",
    fuente: "Ley 1098 de 2006",
  },

  // Estatuto del Consumidor
  {
    tipo: "ley",
    numero: "1480",
    anio: 2011,
    articulo: "5",
    titulo: "Derechos del consumidor",
    contenido: "Son derechos básicos del consumidor: 1. Protección contra riesgos. 2. Información adecuada. 3. Libre elección. 4. Condiciones de trato equitativo. 5. Protección contractual. 6. Mecanismos de protección.",
    materia: "Comercial",
    fuente: "Ley 1480 de 2011",
  },
  {
    tipo: "ley",
    numero: "1480",
    anio: 2011,
    articulo: "11",
    titulo: "Obligación de idoneidad y seguridad",
    contenido: "Todo producto debe ser apto para el uso al que se destina. Los productores y proveedores deben garantizar que los productos sean seguros y no representen riesgos para la salud.",
    materia: "Comercial",
    fuente: "Ley 1480 de 2011",
  },

  // Código Penal
  {
    tipo: "ley",
    numero: "599",
    anio: 2000,
    articulo: "1",
    titulo: "Principio de legalidad",
    contenido: "Nadie podrá ser juzgado sino conforme a leyes preexistentes al acto que se le imputa, ante juez o tribunal competente y con observancia de la plenitud de las formas propias de cada juicio.",
    materia: "Penal",
    fuente: "Ley 599 de 2000",
  },
  {
    tipo: "ley",
    numero: "599",
    anio: 2000,
    articulo: "23",
    titulo: "Determinantes del delito",
    contenido: "Son determinantes del delito: 1. La acción u omisión. 2. La tipicidad. 3. La antijuridicidad. 4. La culpabilidad. 5. La punibilidad.",
    materia: "Penal",
    fuente: "Ley 599 de 2000",
  },

  // Código Sustantivo del Trabajo
  {
    tipo: "decreto",
    numero: "2663",
    anio: 1950,
    articulo: "22",
    titulo: "Contrato de trabajo",
    contenido: "Contrato de trabajo es aquel por el cual una persona natural se obliga a prestar un servicio personal a otra persona, natural o jurídica, bajo la continuada dependencia o subordinación de la segunda y mediante remuneración.",
    materia: "Laboral",
    fuente: "Decreto 2663 de 1950",
  },
  {
    tipo: "decreto",
    numero: "2663",
    anio: 1950,
    articulo: "56",
    titulo: "Terminación del contrato de trabajo",
    contenido: "El contrato de trabajo termina: 1. Por mutuo consentimiento. 2. Por expiración del plazo fijado. 3. Por terminación de la obra o labor contratada. 4. Por liquidación de la empresa. 5. Por suspensión de actividades por más de 120 días.",
    materia: "Laboral",
    fuente: "Decreto 2663 de 1950",
  },
  {
    tipo: "decreto",
    numero: "2663",
    anio: 1950,
    articulo: "64",
    titulo: "Indemnización por despido sin justa causa",
    contenido: "Cuando el empleador dé por terminado el contrato de trabajo a término fijo, antes de la fecha de su vencimiento, o en el de duración determinada, antes de terminada la obra o labor, sin justa causa, deberá pagar al trabajador una indemnización.",
    materia: "Laboral",
    fuente: "Decreto 2663 de 1950",
  },

  // Estatuto Tributario
  {
    tipo: "decreto",
    numero: "624",
    anio: 1989,
    articulo: "79",
    titulo: "Obligados a presentar declaración de renta",
    contenido: "Todas las personas naturales y sucesiones ilíquidas de causantes que hayan sido residentes en el país, al final del año gravable, están obligadas a presentar declaración de renta cuando sus ingresos brutos sean iguales o superiores a 1.400 UVT.",
    materia: "Tributario",
    fuente: "Decreto 624 de 1989",
  },
  {
    tipo: "decreto",
    numero: "624",
    anio: 1989,
    articulo: "437",
    titulo: "Impuesto sobre las ventas - IVA",
    contenido: "El impuesto sobre las ventas grava la venta de bienes corporales muebles e inmuebles, la prestación de servicios en el territorio nacional, y la importación de bienes corporales que no constituyan bienes de capital.",
    materia: "Tributario",
    fuente: "Decreto 624 de 1989",
  },

  // Ley de Habeas Data
  {
    tipo: "ley",
    numero: "1581",
    anio: 2012,
    articulo: "5",
    titulo: "Derechos de los titulares de los datos",
    contenido: "El titular de los datos personales tiene derecho a: 1. Conocer, actualizar y rectificar sus datos. 2. Solicitar prueba de la autorización. 3. Ser informado del uso de sus datos. 4. Presentar quejas. 5. Revocar la autorización.",
    materia: "Constitucional",
    fuente: "Ley 1581 de 2012",
  },

  // Ley de Acción de Tutela
  {
    tipo: "decreto",
    numero: "2591",
    anio: 1991,
    articulo: "6",
    titulo: "Procedencia de la acción de tutela",
    contenido: "Cualquier persona podrá interponer la acción de tutela por sí misma o a través de representante, para reclamar la protección inmediata de sus derechos constitucionales fundamentales cuando resulte vulnerados o amenazados.",
    materia: "Constitucional",
    fuente: "Decreto 2591 de 1991",
  },
  {
    tipo: "decreto",
    numero: "2591",
    anio: 1991,
    articulo: "11",
    titulo: "Fallo de tutela",
    contenido: "El juez pronunciara su fallo dentro de los diez (10) días siguientes a la radicación de la acción de tutela. El fallo será de cumplimiento inmediato y podrá impugnarse dentro de los tres (3) días siguientes.",
    materia: "Constitucional",
    fuente: "Decreto 2591 de 1991",
  },

  // Código de Procedimiento Administrativo
  {
    tipo: "ley",
    numero: "1437",
    anio: 2011,
    articulo: "1",
    titulo: "Objeto y principios",
    contenido: "El presente código tiene por objeto desarrollar los derechos de las personas en sus relaciones con la administración, garantizar la eficacia de la función administrativa y asegurar el cumplimiento de los fines del Estado.",
    materia: "Administrativo",
    fuente: "Ley 1437 de 2011",
  },
  {
    tipo: "ley",
    numero: "1437",
    anio: 2011,
    articulo: "137",
    titulo: "Recurso de reposición",
    contenido: "Contra los actos administrativos procede el recurso de reposición. Deberá interponerse dentro de los diez (10) días siguientes a la notificación del acto. El término para resolver es de treinta (30) días.",
    materia: "Administrativo",
    fuente: "Ley 1437 de 2011",
  },
  {
    tipo: "ley",
    numero: "1437",
    anio: 2011,
    articulo: "151",
    titulo: "Recurso de apelación",
    contenido: "Contra los actos administrativos que no pongan fin a la vía gubernativa procede el recurso de apelación. Deberá interponerse dentro de los diez (10) días siguientes a la notificación del acto.",
    materia: "Administrativo",
    fuente: "Ley 1437 de 2011",
  },

  // Ley de Protección al Consumidor Financiero
  {
    tipo: "ley",
    numero: "1328",
    anio: 2009,
    articulo: "1",
    titulo: "Objeto y ámbito de aplicación",
    contenido: "El presente estatuto tiene por objeto la protección de los usuarios de los servicios financieros, garantizar el adecuado funcionamiento del sistema financiero y promover la competencia en el sector.",
    materia: "Comercial",
    fuente: "Ley 1328 de 2009",
  },

  // Ley de Insolvencia
  {
    tipo: "ley",
    numero: "1116",
    anio: 2006,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El presente estatuto tiene por objeto preservar la unidad productiva y económica de las empresas en crisis, proteger el crédito y lograr la satisfacción eficiente y oportuna de los acreedores.",
    materia: "Comercial",
    fuente: "Ley 1116 de 2006",
  },

  // Ley de Arbitramento
  {
    tipo: "ley",
    numero: "1563",
    anio: 2012,
    articulo: "1",
    titulo: "Objeto y ámbito de aplicación",
    contenido: "El presente estatuto regula el arbitramento nacional e internacional, como mecanismo alternativo de solución de controversias. Las partes pueden someter a arbitramento las controversias sobre materias de libre disposición.",
    materia: "Procedimental",
    fuente: "Ley 1563 de 2012",
  },

  // Ley de Conciliación
  {
    tipo: "ley",
    numero: "640",
    anio: 2001,
    articulo: "1",
    titulo: "Objeto",
    contenido: "La conciliación es un mecanismo de solución alternativa de conflictos mediante el cual dos o más personas gestionan sus propios conflictos con la ayuda de un tercero neutral y calificado.",
    materia: "Procedimental",
    fuente: "Ley 640 de 2001",
  },

  // Ley de Responsabilidad Fiscal
  {
    tipo: "ley",
    numero: "610",
    anio: 2000,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El presente estatuto establece los principios y procedimientos de la responsabilidad fiscal de los servidores públicos y de los particulares que manejen o administren recursos o bienes del Estado.",
    materia: "Administrativo",
    fuente: "Ley 610 de 2000",
  },

  // Ley de Control Interno
  {
    tipo: "ley",
    numero: "87",
    anio: 1993,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El sistema de control interno de las entidades y organismos del Estado se establece con el fin de que la función administrativa se desarrolle con sujeción a los principios de legalidad, moralidad, eficacia, economía, celeridad, imparcialidad y publicidad.",
    materia: "Administrativo",
    fuente: "Ley 87 de 1993",
  },

  // Ley de Transparencia
  {
    tipo: "ley",
    numero: "1712",
    anio: 2014,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El presente estatuto tiene por objeto garantizar el derecho de acceso a la información pública, la transparencia en la gestión pública y la rendición de cuentas.",
    materia: "Administrativo",
    fuente: "Ley 1712 de 2014",
  },

  // Ley de Víctimas
  {
    tipo: "ley",
    numero: "1448",
    anio: 2011,
    articulo: "3",
    titulo: "Objeto",
    contenido: "El presente estatuto tiene por objeto establecer medidas de atención, asistencia y reparación integral a las víctimas del conflicto armado interno y disposiciones sobre justicia transicional.",
    materia: "Constitucional",
    fuente: "Ley 1448 de 2011",
  },

  // Ley de Tierras
  {
    tipo: "ley",
    numero: "160",
    anio: 1994,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El presente estatuto tiene por objeto crear el Sistema Nacional de Reforma Agraria y Desarrollo Rural Campesino, establecer las bases para la organización del Fondo Nacional Agrario y regular la adquisición y adecuación de tierras.",
    materia: "Administrativo",
    fuente: "Ley 160 de 1994",
  },

  // Ley de Minería
  {
    tipo: "ley",
    numero: "685",
    anio: 2001,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El presente código tiene por objeto regular la exploración y explotación de minerales dentro del territorio nacional, en sus fases de exploración, construcción, montaje, explotación, beneficio, transporte y comercialización.",
    materia: "Administrativo",
    fuente: "Ley 685 de 2001",
  },

  // Ley de Aguas
  {
    tipo: "ley",
    numero: "99",
    anio: 1993,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El presente estatuto tiene por objeto la organización del Sistema Nacional Ambiental, la reestructuración del Ministerio del Medio Ambiente, la creación de las Corporaciones Autónomas Regionales y de los Institutos de Investigación.",
    materia: "Administrativo",
    fuente: "Ley 99 de 1993",
  },

  // Ley de Propiedad Intelectual
  {
    tipo: "decreto",
    numero: "3526",
    anio: 2000,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El presente estatuto tiene por objeto regular el derecho de autor y los derechos conexos, en desarrollo de los artículos 70 y 72 de la Constitución Política y de los tratados internacionales sobre la materia.",
    materia: "Comercial",
    fuente: "Decreto 3526 de 2000",
  },

  // Ley de Marcas
  {
    tipo: "decreto",
    numero: "486",
    anio: 2000,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El presente estatuto tiene por objeto regular el régimen de la propiedad industrial en Colombia, en desarrollo de los artículos 58, 72 y 333 de la Constitución Política y de los tratados internacionales sobre la materia.",
    materia: "Comercial",
    fuente: "Decreto 486 de 2000",
  },

  // Ley de Patentes
  {
    tipo: "decreto",
    numero: "2106",
    anio: 2019,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El presente estatuto tiene por objeto modernizar el régimen de propiedad industrial en Colombia, fortalecer la protección de las invenciones y promover la innovación y el desarrollo tecnológico.",
    materia: "Comercial",
    fuente: "Decreto 2106 de 2019",
  },

  // Ley de Competencia Desleal
  {
    tipo: "ley",
    numero: "256",
    anio: 1996,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El presente estatuto tiene por objeto regular los actos de competencia desleal y establecer las sanciones correspondientes, en desarrollo del artículo 333 de la Constitución Política.",
    materia: "Comercial",
    fuente: "Ley 256 de 1996",
  },

  // Ley de Protección de Datos Personales
  {
    tipo: "ley",
    numero: "1581",
    anio: 2012,
    articulo: "10",
    titulo: "Autorización del titular",
    contenido: "El tratamiento de datos personales sólo podrá ejercerse con el consentimiento previo, expreso e informado del titular. El consentimiento debe ser obtenido por escrito o por medios electrónicos.",
    materia: "Constitucional",
    fuente: "Ley 1581 de 2012",
  },

  // Ley de Habeas Data
  {
    tipo: "ley",
    numero: "1266",
    anio: 2008,
    articulo: "1",
    titulo: "Objeto",
    contenido: "El presente estatuto tiene por objeto desarrollar el derecho constitucional de habeas data y regular el manejo de la información contenida en bases de datos personales, en especial de naturaleza financiera, crediticia, comercial, de servicios y proveniente de terceros países.",
    materia: "Constitucional",
    fuente: "Ley 1266 de 2008",
  },

  // Ley de Acceso a la Información
  {
    tipo: "ley",
    numero: "1712",
    anio: 2014,
    articulo: "11",
    titulo: "Información pública",
    contenido: "Toda información en poder de las autoridades públicas es pública y debe ser accesible a cualquier persona, salvo las excepciones establecidas en la Constitución y la ley.",
    materia: "Administrativo",
    fuente: "Ley 1712 de 2014",
  },

  // Ley de Transparencia y Acceso a la Información
  {
    tipo: "ley",
    numero: "1712",
    anio: 2014,
    articulo: "27",
    titulo: "Excepciones al derecho de acceso",
    contenido: "Son excepciones al derecho de acceso a la información pública: 1. La información clasificada como reservada o clasificada. 2. La información que afecte la defensa y seguridad nacional. 3. La información que afecte la vida, seguridad o salud de una persona.",
    materia: "Administrativo",
    fuente: "Ley 1712 de 2014",
  },
];

async function main() {
  console.log("🚀 Iniciando seed de normas críticas...");
  const db = getDb();

  let creadas = 0;
  let saltadas = 0;

  for (const norma of normasCriticass) {
    try {
      // Verificar si ya existe
      const existe = await db.execute({
        sql: "SELECT id FROM normas WHERE tipo = ? AND numero = ? AND anio = ? AND articulo = ?",
        args: [norma.tipo, norma.numero, norma.anio, norma.articulo],
      });

      if (existe.rows.length > 0) {
        saltadas++;
        continue;
      }

      // Insertar norma
      await db.execute({
        sql: `INSERT INTO normas (id, tipo, numero, anio, articulo, titulo, contenido, materia, fuente, created_at) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          uuidv4(),
          norma.tipo,
          norma.numero,
          norma.anio,
          norma.articulo,
          norma.titulo,
          norma.contenido,
          norma.materia,
          norma.fuente,
          new Date().toISOString(),
        ],
      });

      creadas++;
      console.log(`✅ ${norma.tipo} ${norma.numero} de ${norma.anio}, Art. ${norma.articulo}`);
    } catch (error) {
      console.error(`❌ Error con ${norma.tipo} ${norma.numero} de ${norma.anio}:`, error);
    }
  }

  console.log(`\n📊 Resumen:`);
  console.log(`   ✅ Creadas: ${creadas}`);
  console.log(`   ⏭️  Saltadas (ya existían): ${saltadas}`);
  console.log(`   📋 Total procesadas: ${normasCriticass.length}`);
}

main().catch(console.error);