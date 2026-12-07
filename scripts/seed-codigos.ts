import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const normas = [
  // ========== CÓDIGO CIVIL (artículos más usados en litigio) ==========
  { id: "cc-1", tipo: "Código", numero: "Civil", anio: 1873, titulo: "Código Civil Colombiano", articulo: "1", contenido: "La ley es una declaración de la voluntad soberana que, manifestada conforme a la Constitución Política, manda, prohíbe o permite.", materia: "ley,definicion,voluntad soberana,Constitucion", fuente: "Congreso de Colombia" },
  { id: "cc-2", tipo: "Código", numero: "Civil", anio: 1873, titulo: "Código Civil Colombiano", articulo: "2", contenido: "La ley deroga la ley. Sus disposiciones no pueden ser abrogadas o derogadas sino por otras leyes, ni será válida la renuncia general de las leyes.", materia: "derogacion,leyes,abrogacion", fuente: "Congreso de Colombia" },
  { id: "cc-3", tipo: "Código", numero: "Civil", anio: 1873, titulo: "Código Civil Colombiano", articulo: "1501", contenido: "Contrato o convención es un acto por el cual una parte se obliga para con otra a dar, hacer o no hacer alguna cosa. Cada parte puede ser una o muchas personas.", materia: "contrato,convencion,obligacion,partes", fuente: "Congreso de Colombia" },
  { id: "cc-4", tipo: "Código", numero: "Civil", anio: 1873, titulo: "Código Civil Colombiano", articulo: "1502", contenido: "Para que una persona se obligue a otra por un contrato o convención, se requiere: 1) que sea legalmente capaz; 2) que consienta en dicho acto o convención y su consentimiento no adolezca de vicio; 3) que recaiga sobre un objeto lícito; 4) que tenga una causa lícita.", materia: "capacidad,consentimiento,objeto licito,causa licita,validez contrato", fuente: "Congreso de Colombia" },
  { id: "cc-5", tipo: "Código", numero: "Civil", anio: 1873, titulo: "Código Civil Colombiano", articulo: "1546", contenido: "En los contratos bilaterales hay condición resolutoria expresa en caso de no cumplirse por uno de los contratantes lo pactado. Podrá el otro contratante pedir a su arbitrio o la resolución o el cumplimiento del contrato con indemnización de perjuicios.", materia: "incumplimiento,contrato bilateral,resolucion,indemnizacion", fuente: "Congreso de Colombia" },
  { id: "cc-6", tipo: "Código", numero: "Civil", anio: 1873, titulo: "Código Civil Colombiano", articulo: "2341", contenido: "El que ha cometido un delito o cuasidelito que ha inferido daño a otro, es obligado a la indemnización; sin perjuicio de la pena que le impongan las leyes por el delito o cuasidelito.", materia: "responsabilidad civil,daño,indemnizacion,delito,cuasidelito", fuente: "Congreso de Colombia" },
  { id: "cc-7", tipo: "Código", numero: "Civil", anio: 1873, titulo: "Código Civil Colombiano", articulo: "2356", contenido: "La culpa en grado grave (culpa lata) es equivalente al dolo en cuanto a los efectos de la obligación de indemnizar; pero no se equipara al dolo en cuanto a otros efectos.", materia: "culpa grave,dolo,indemnizacion,equivalencia", fuente: "Congreso de Colombia" },
  { id: "cc-8", tipo: "Código", numero: "Civil", anio: 1873, titulo: "Código Civil Colombiano", articulo: "2536", contenido: "Las acciones ordinarias que nacen de los actos y contratos prescriben en diez años.", materia: "prescripcion,accion ordinaria,10 años", fuente: "Congreso de Colombia" },
  { id: "cc-9", tipo: "Código", numero: "Civil", anio: 1873, titulo: "Código Civil Colombiano", articulo: "2537", contenido: "Las acciones extraordinarias que nacen de los actos y contratos prescriben en cinco años.", materia: "prescripcion,accion extraordinaria,5 años", fuente: "Congreso de Colombia" },
  { id: "cc-10", tipo: "Código", numero: "Civil", anio: 1873, titulo: "Código Civil Colombiano", articulo: "1602", contenido: "Todo contrato legalmente celebrado es una ley para los contratantes, y no puede ser invalidado sino por su consentimiento mutuo o por causas legales.", materia: "fuerza obligatoria,contrato,consentimiento mutuo", fuente: "Congreso de Colombia" },

  // ========== CÓDIGO PENAL (Ley 599 de 2000) ==========
  { id: "cp-1", tipo: "Código", numero: "Penal", anio: 2000, titulo: "Código Penal Colombiano (Ley 599 de 2000)", articulo: "1", contenido: "Nadie podrá ser juzgado sino conforme a leyes preexistentes al acto que se le imputa, ante juez o tribunal competente y con observancia de la plenitud de las formas propias de cada juicio.", materia: "legalidad,juez competente,debido proceso", fuente: "Congreso de Colombia" },
  { id: "cp-2", tipo: "Código", numero: "Penal", anio: 2000, titulo: "Código Penal Colombiano (Ley 599 de 2000)", articulo: "7", contenido: "La conducta punible debe ser realizada dolosamente o culposamente. La ley no permitirá sancionar por hechos u omisiones que no hayan sido realizados con alguna de estas formas de culpabilidad.", materia: "dolo,culpa,culpabilidad,conducta punible", fuente: "Congreso de Colombia" },
  { id: "cp-3", tipo: "Código", numero: "Penal", anio: 2000, titulo: "Código Penal Colombiano (Ley 599 de 2000)", articulo: "23", contenido: "Son autores quienes realicen el hecho punible por sí solos o en compañía de otros.", materia: "autor,coautor,hecho punible", fuente: "Congreso de Colombia" },
  { id: "cp-4", tipo: "Código", numero: "Penal", anio: 2000, titulo: "Código Penal Colombiano (Ley 599 de 2000)", articulo: "29", contenido: "El determinador es quien determina a otro a realizar la conducta punible. El inductor es quien induce a otro a realizar la conducta punible.", materia: "determinador,inductor,participacion", fuente: "Congreso de Colombia" },
  { id: "cp-5", tipo: "Código", numero: "Penal", anio: 2000, titulo: "Código Penal Colombiano (Ley 599 de 2000)", articulo: "103", contenido: "El homicidio simple: el que mate a otro, incurrirá en prisión de trece (13) a veinticinco (25) años.", materia: "homicidio,prision,pena", fuente: "Congreso de Colombia" },
  { id: "cp-6", tipo: "Código", numero: "Penal", anio: 2000, titulo: "Código Penal Colombiano (Ley 599 de 2000)", articulo: "205", contenido: "El que tenga acceso carnal con persona menor de catorce (14) años, en cualquier circunstancia o con su consentimiento, incurrirá en prisión de trece (13) a diecisiete (17) años.", materia: "acceso carnal,menor,violencia sexual", fuente: "Congreso de Colombia" },
  { id: "cp-7", tipo: "Código", numero: "Penal", anio: 2000, titulo: "Código Penal Colombiano (Ley 599 de 2000)", articulo: "239", contenido: "El que sustrayere, destruyere, inutilizare, hiciere desaparecer o alterare cosa mueble inmueble o semoviente, total o parcialmente ajena, con ánimo de lucro y en provecho propio o de un tercero, incurrirá en prisión de treinta y dos (32) a ciento cuarenta y cuatro (144) meses y multa de ciento treinta y tres (133) a mil (1000) salarios mínimos legales mensuales vigentes.", materia: "hurto,cosa mueble,animo de lucro", fuente: "Congreso de Colombia" },
  { id: "cp-8", tipo: "Código", numero: "Penal", anio: 2000, titulo: "Código Penal Colombiano (Ley 599 de 2000)", articulo: "245", contenido: "El que mediante engaño induzca a otro en error, con el propósito de obtener para sí o para un tercero provecho injusto en perjuicio ajeno, incurrirá en prisión de treinta y dos (32) a ciento ocho (108) meses y multa de cien (100) a mil (1000) salarios mínimos legales mensuales vigentes.", materia: "estafa,engaño,error,provecho injusto", fuente: "Congreso de Colombia" },
  { id: "cp-9", tipo: "Código", numero: "Penal", anio: 2000, titulo: "Código Penal Colombiano (Ley 599 de 2000)", articulo: "323", contenido: "El que sin estar autorizado por el respectivo titular de los derechos patrimoniales sobre obras literarias, artísticas o científicas, o sobre sus transformaciones, interpretaciones o ejecuciones, las reproduzca, edite, ejecute, difunda, comunique o transforme, incurrirá en prisión de cuatro (4) a ocho (8) años y multa de cincuenta (50) a quinientos (500) salarios mínimos legales mensuales vigentes.", materia: "derechos de autor,propiedad intelectual,reproduccion no autorizada", fuente: "Congreso de Colombia" },
  { id: "cp-10", tipo: "Código", numero: "Penal", anio: 2000, titulo: "Código Penal Colombiano (Ley 599 de 2000)", articulo: "396", contenido: "El que promueva, organice, dirija, sostenga, financie o administre una asociación ilícita, incurrirá en prisión de noventa y seis (96) a ciento cuarenta y cuatro (144) meses y multa de mil trescientos treinta y tres (1.333) a diez mil (10.000) salarios mínimos legales mensuales vigentes.", materia: "asociacion ilicita,concierto para delinquir", fuente: "Congreso de Colombia" },

  // ========== CÓDIGO DE COMERCIO (Decreto 410 de 1971) ==========
  { id: "ccom-1", tipo: "Código", numero: "Comercio", anio: 1971, titulo: "Código de Comercio Colombiano", articulo: "1", contenido: "Son comerciantes las personas que profesionalmente se ocupan en alguna de las actividades que la ley considera mercantiles. La calidad de comerciante se adquiere aunque la actividad mercantil se ejerza por medio de apoderado, intermediario o interpuesta persona.", materia: "comerciante,actividad mercantil,profesional", fuente: "Gobierno Nacional" },
  { id: "ccom-2", tipo: "Código", numero: "Comercio", anio: 1971, titulo: "Código de Comercio Colombiano", articulo: "13", contenido: "Los actos, operaciones y contratos mercantiles, se presumen celebrados para formar parte del giro ordinario del comercio del comerciante que los ejecuta.", materia: "presuncion,actos mercantiles,giro ordinario", fuente: "Gobierno Nacional" },
  { id: "ccom-3", tipo: "Código", numero: "Comercio", anio: 1971, titulo: "Código de Comercio Colombiano", articulo: "100", contenido: "Son comerciantes: 1) Las personas que se hallen inscritas en el registro mercantil; 2) Las que abran establecimientos de comercio; 3) Las que ejerzan profesionalmente actividades mercantiles.", materia: "comerciantes,registro mercantil,establecimientos", fuente: "Gobierno Nacional" },
  { id: "ccom-4", tipo: "Código", numero: "Comercio", anio: 1971, titulo: "Código de Comercio Colombiano", articulo: "424", contenido: "La sociedad comercial se constituye por contrato entre dos o más personas que se obligan a hacer un aporte en dinero, en industria o en otros bienes apreciables en dinero, con el fin de repartirse entre sí las utilidades obtenidas en la empresa o actividad social.", materia: "sociedad comercial,contrato,aporte,utilidades", fuente: "Gobierno Nacional" },
  { id: "ccom-5", tipo: "Código", numero: "Comercio", anio: 1971, titulo: "Código de Comercio Colombiano", articulo: "434", contenido: "La sociedad de responsabilidad limitada se constituye entre socios que responden, cada uno, hasta el monto de sus aportes. El capital social no podrá ser inferior a quinientos mil pesos y se dividirá en cuotas de igual valor, que serán indivisibles.", materia: "sociedad limitada,responsabilidad,aportes,capital social", fuente: "Gobierno Nacional" },
  { id: "ccom-6", tipo: "Código", numero: "Comercio", anio: 1971, titulo: "Código de Comercio Colombiano", articulo: "780", contenido: "El título de crédito es un documento necesario para ejercer el derecho literal y autónomo expresado en el mismo.", materia: "titulo de credito,documento,derecho literal,autonomo", fuente: "Gobierno Nacional" },
  { id: "ccom-7", tipo: "Código", numero: "Comercio", anio: 1971, titulo: "Código de Comercio Colombiano", articulo: "781", contenido: "Los títulos de crédito pueden ser: 1) Nominativos; 2) A la orden; 3) Al portador.", materia: "titulos de credito,nominativos,orden,portador", fuente: "Gobierno Nacional" },
  { id: "ccom-8", tipo: "Código", numero: "Comercio", anio: 1971, titulo: "Código de Comercio Colombiano", articulo: "898", contenido: "El contrato de compraventa mercantil es aquel en que una de las partes se obliga a transferir la propiedad de una cosa y la otra a pagar por ella un precio cierto en dinero.", materia: "compraventa mercantil,transferencia,precio", fuente: "Gobierno Nacional" },
  { id: "ccom-9", tipo: "Código", numero: "Comercio", anio: 1971, titulo: "Código de Comercio Colombiano", articulo: "905", contenido: "El contrato de suministro es aquel en que una parte se obliga a ejecutar prestaciones periódicas o continuadas de cosas o servicios, y la otra a pagar por ellas un precio determinado.", materia: "suministro,prestaciones periodicas,servicios", fuente: "Gobierno Nacional" },
  { id: "ccom-10", tipo: "Código", numero: "Comercio", anio: 1971, titulo: "Código de Comercio Colombiano", articulo: "1012", contenido: "El contrato de seguro es aquel por el cual el asegurador se obliga, mediante el pago de una prima, a resarcir un daño o a cumplir una prestación convenida cuando ocurra el evento previsto.", materia: "seguro,asegurador,prima,riesgo", fuente: "Gobierno Nacional" },
];

async function seed() {
  console.log("🌱 Iniciando seed de códigos...\n");

  let insertados = 0;
  let errores = 0;

  for (const norma of normas) {
    try {
      await db.execute({
        sql: `INSERT OR IGNORE INTO normas (id, tipo, numero, anio, titulo, articulo, contenido, materia, fuente) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [norma.id, norma.tipo, norma.numero, norma.anio, norma.titulo, norma.articulo, norma.contenido, norma.materia, norma.fuente],
      });
      insertados++;
      console.log(`✅ ${norma.tipo} ${norma.numero}, Art. ${norma.articulo}`);
    } catch (error: any) {
      errores++;
      console.error(`❌ Error en ${norma.id}: ${error.message}`);
    }
  }

  console.log(`\n🎉 Seed completado!`);
  console.log(`   ✅ Insertados: ${insertados}`);
  console.log(`   ❌ Errores: ${errores}`);
  console.log(`   📊 Total: ${normas.length}`);

  const result = await db.execute("SELECT COUNT(*) as total FROM normas");
  console.log(`\n📚 Total de normas en la base: ${result.rows[0].total}`);

  process.exit(0);
}

seed().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});