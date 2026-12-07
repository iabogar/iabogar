import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

// Conectar a Turso
const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

// Datos a insertar (estructura real de la tabla normas)
const normas = [
  // Ley 91/1989 - FOMAG
  { id: "ley-91-1989-1", tipo: "Ley", numero: "91", anio: 1989, titulo: "Ley 91 de 1989 - FOMAG", articulo: "1", contenido: "Créase el Fondo Nacional de Prestaciones Sociales del Magisterio - FOMAG, como una cuenta especial de la Nación, sin personería jurídica, administrada por una fiduciaria, con el objeto de administrar y financiar el reconocimiento y pago de las prestaciones sociales de los docentes oficiales.", materia: "FOMAG,docentes,prestaciones,sociales,magisterio", fuente: "Congreso de Colombia" },
  { id: "ley-91-1989-2", tipo: "Ley", numero: "91", anio: 1989, titulo: "Ley 91 de 1989 - FOMAG", articulo: "2", contenido: "El FOMAG tendrá como objeto administrar y financiar el reconocimiento y pago de las prestaciones sociales de los docentes oficiales de los establecimientos educativos estatales, incluyendo pensiones de jubilación, indemnizaciones sustitutivas y cesantías.", materia: "FOMAG,pensiones,jubilacion,cesantias,docentes", fuente: "Congreso de Colombia" },
  { id: "ley-91-1989-3", tipo: "Ley", numero: "91", anio: 1989, titulo: "Ley 91 de 1989 - FOMAG", articulo: "3", contenido: "El FOMAG se conformará con: a) Los recursos que le asigne la Nación en el Presupuesto General; b) Los aportes de los departamentos y distritos; c) Los rendimientos financieros; d) Los demás recursos que le sean asignados por ley.", materia: "FOMAG,recursos,financiacion,aportes", fuente: "Congreso de Colombia" },
  { id: "ley-91-1989-4", tipo: "Ley", numero: "91", anio: 1989, titulo: "Ley 91 de 1989 - FOMAG", articulo: "4", contenido: "Para efectos del reconocimiento de las prestaciones sociales, se entiende por docente oficial todo aquel que preste sus servicios en establecimientos educativos estatales y que se encuentre vinculado conforme a la ley.", materia: "FOMAG,docente,oficial,definicion,vinculacion", fuente: "Congreso de Colombia" },
  { id: "ley-91-1989-5", tipo: "Ley", numero: "91", anio: 1989, titulo: "Ley 91 de 1989 - FOMAG", articulo: "5", contenido: "Los docentes oficiales tendrán derecho al reconocimiento y pago de su pensión de jubilación cuando hayan cumplido la edad y el tiempo de servicio requeridos por la ley, o cuando se encuentren en situación de invalidez.", materia: "FOMAG,pension,jubilacion,requisitos,edad,servicio", fuente: "Congreso de Colombia" },
  { id: "ley-91-1989-6", tipo: "Ley", numero: "91", anio: 1989, titulo: "Ley 91 de 1989 - FOMAG", articulo: "6", contenido: "El tiempo de servicio para efectos de la pensión de jubilación se computará desde la fecha de vinculación del docente al servicio oficial, incluyendo el tiempo de servicio prestado antes de la vigencia de esta ley.", materia: "FOMAG,tiempo,servicio,computo,pension", fuente: "Congreso de Colombia" },
  { id: "ley-91-1989-7", tipo: "Ley", numero: "91", anio: 1989, titulo: "Ley 91 de 1989 - FOMAG", articulo: "7", contenido: "La pensión de jubilación de los docentes oficiales será equivalente al 75% del salario básico mensual que el docente devengaba al momento de cumplir los requisitos, o del promedio de los últimos doce meses si fuere mayor.", materia: "FOMAG,pension,75%,salario,basico,calculo", fuente: "Congreso de Colombia" },
  { id: "ley-91-1989-8", tipo: "Ley", numero: "91", anio: 1989, titulo: "Ley 91 de 1989 - FOMAG", articulo: "8", contenido: "Los docentes que al entrar en vigencia esta ley hayan cumplido los requisitos para obtener la pensión de jubilación, tendrán derecho a que se les reconozca y pague conforme a las normas anteriores que les fueren más favorables.", materia: "FOMAG,derecho,adquirido,regimen,anterior,favorable", fuente: "Congreso de Colombia" },
  { id: "ley-91-1989-9", tipo: "Ley", numero: "91", anio: 1989, titulo: "Ley 91 de 1989 - FOMAG", articulo: "9", contenido: "El Gobierno Nacional reglamentará el funcionamiento del FOMAG, la administración de los recursos, los procedimientos para el reconocimiento y pago de las prestaciones sociales, y todo lo relacionado con la operación del fondo.", materia: "FOMAG,reglamentacion,funcionamiento,procedimientos", fuente: "Congreso de Colombia" },
  { id: "ley-91-1989-10", tipo: "Ley", numero: "91", anio: 1989, titulo: "Ley 91 de 1989 - FOMAG", articulo: "10", contenido: "Los recursos del FOMAG son inembargables y no podrán ser afectados para ningún fin distinto al pago de las prestaciones sociales de los docentes oficiales.", materia: "FOMAG,inembargable,recursos,proteccion,prestaciones", fuente: "Congreso de Colombia" },

  // Decreto 1278/2002 - Estatuto Docente
  { id: "decreto-1278-2002-1", tipo: "Decreto", numero: "1278", anio: 2002, titulo: "Decreto 1278 de 2002 - Estatuto Docente", articulo: "1", contenido: "El presente estatuto regula las relaciones entre el Estado y los docentes oficiales de los establecimientos educativos estatales, en lo concerniente a su vinculación, evaluación, ascenso, retiro y prestaciones sociales.", materia: "estatuto,docente,regulacion,vinculacion,evaluacion", fuente: "Presidencia de la República" },
  { id: "decreto-1278-2002-2", tipo: "Decreto", numero: "1278", anio: 2002, titulo: "Decreto 1278 de 2002 - Estatuto Docente", articulo: "2", contenido: "Son docentes oficiales quienes prestan sus servicios en los establecimientos educativos estatales y se rigen por el presente estatuto, sin perjuicio de lo dispuesto en normas especiales.", materia: "docente,oficial,definicion,establecimientos,estatales", fuente: "Presidencia de la República" },
  { id: "decreto-1278-2002-3", tipo: "Decreto", numero: "1278", anio: 2002, titulo: "Decreto 1278 de 2002 - Estatuto Docente", articulo: "3", contenido: "La vinculación de los docentes oficiales se hará mediante nombramiento en período de prueba, que tendrá una duración de un año, al cabo del cual se evaluará su desempeño para decidir sobre su integración al servicio.", materia: "vinculacion,periodo,prueba,evaluacion,desempeno", fuente: "Presidencia de la República" },
  { id: "decreto-1278-2002-4", tipo: "Decreto", numero: "1278", anio: 2002, titulo: "Decreto 1278 de 2002 - Estatuto Docente", articulo: "4", contenido: "Los docentes oficiales se clasifican en: a) Docentes de aula; b) Directivos docentes; c) Docentes de apoyo. Cada categoría tiene requisitos y funciones específicas.", materia: "clasificacion,docentes,aula,directivos,apoyo", fuente: "Presidencia de la República" },
  { id: "decreto-1278-2002-5", tipo: "Decreto", numero: "1278", anio: 2002, titulo: "Decreto 1278 de 2002 - Estatuto Docente", articulo: "5", contenido: "Los docentes oficiales tienen derecho a: a) Estabilidad en el cargo; b) Escalafón y ascensos; c) Capacitación y actualización; d) Prestaciones sociales; e) Condiciones dignas de trabajo.", materia: "derechos,docentes,estabilidad,escalafon,capacitacion", fuente: "Presidencia de la República" },
  { id: "decreto-1278-2002-6", tipo: "Decreto", numero: "1278", anio: 2002, titulo: "Decreto 1278 de 2002 - Estatuto Docente", articulo: "6", contenido: "El escalafón docente se estructura en tres grados: A, B y C, cada uno con cinco niveles. El ascenso de nivel se obtiene por evaluación favorable del desempeño y cumplimiento de requisitos de formación.", materia: "escalafon,grados,niveles,ascenso,evaluacion", fuente: "Presidencia de la República" },
  { id: "decreto-1278-2002-7", tipo: "Decreto", numero: "1278", anio: 2002, titulo: "Decreto 1278 de 2002 - Estatuto Docente", articulo: "7", contenido: "La evaluación del desempeño docente se realizará anualmente y tendrá en cuenta: a) Competencias profesionales; b) Logros de los estudiantes; c) Cumplimiento de funciones; d) Compromiso institucional.", materia: "evaluacion,desempeno,competencias,logros,funciones", fuente: "Presidencia de la República" },
  { id: "decreto-1278-2002-8", tipo: "Decreto", numero: "1278", anio: 2002, titulo: "Decreto 1278 de 2002 - Estatuto Docente", articulo: "8", contenido: "El retiro del servicio de los docentes oficiales procederá por: a) Cumplimiento de la edad y tiempo de servicio; b) Renuncia; c) Destitución; d) Muerte; e) Incapacidad física o mental permanente.", materia: "retiro,servicio,causales,jubilacion,renuncia,destitucion", fuente: "Presidencia de la República" },
  { id: "decreto-1278-2002-9", tipo: "Decreto", numero: "1278", anio: 2002, titulo: "Decreto 1278 de 2002 - Estatuto Docente", articulo: "9", contenido: "Los docentes oficiales tienen derecho a la pensión de jubilación cuando hayan cumplido 55 años de edad y 25 años de servicio, o cuando se encuentren en situación de invalidez conforme a la ley.", materia: "pension,jubilacion,requisitos,edad,55,servicio,25", fuente: "Presidencia de la República" },
  { id: "decreto-1278-2002-10", tipo: "Decreto", numero: "1278", anio: 2002, titulo: "Decreto 1278 de 2002 - Estatuto Docente", articulo: "10", contenido: "El Gobierno Nacional, a través del Ministerio de Educación, reglamentará todo lo relacionado con la aplicación del presente estatuto, incluyendo los procedimientos de evaluación, escalafón y retiro.", materia: "reglamentacion,ministerio,educacion,aplicacion,procedimientos", fuente: "Presidencia de la República" },

  // Ley 115/1994 - Educación
  { id: "ley-115-1994-1", tipo: "Ley", numero: "115", anio: 1994, titulo: "Ley 115 de 1994 - Ley General de Educación", articulo: "1", contenido: "La educación es un proceso de formación permanente, personal, cultural y social que se fundamenta en una concepción integral de la persona humana, de su dignidad, de sus derechos y de sus deberes.", materia: "educacion,definicion,formacion,dignidad,derechos", fuente: "Congreso de Colombia" },
  { id: "ley-115-1994-2", tipo: "Ley", numero: "115", anio: 1994, titulo: "Ley 115 de 1994 - Ley General de Educación", articulo: "2", contenido: "La educación se impartirá en un proceso de formación integral, física, psíquica, intelectual, moral, espiritual, social, afectiva, ética, cívica y demás valores humanos.", materia: "educacion,integral,formacion,valores,humanos", fuente: "Congreso de Colombia" },
  { id: "ley-115-1994-3", tipo: "Ley", numero: "115", anio: 1994, titulo: "Ley 115 de 1994 - Ley General de Educación", articulo: "3", contenido: "La educación se desarrollará atendiendo a los siguientes fines: a) El pleno desarrollo de la personalidad; b) La formación en el respeto a la vida y a los derechos humanos; c) La adquisición de valores.", materia: "fines,educacion,personalidad,respeto,valores", fuente: "Congreso de Colombia" },
  { id: "ley-115-1994-4", tipo: "Ley", numero: "115", anio: 1994, titulo: "Ley 115 de 1994 - Ley General de Educación", articulo: "4", contenido: "El Estado, la sociedad y la familia son responsables de la educación, que es obligatoria entre los cinco y los quince años de edad y que comprenderá como mínimo, un año de preescolar y nueve de educación básica.", materia: "obligatoriedad,educacion,edad,preescolar,basica", fuente: "Congreso de Colombia" },
  { id: "ley-115-1994-5", tipo: "Ley", numero: "115", anio: 1994, titulo: "Ley 115 de 1994 - Ley General de Educación", articulo: "5", contenido: "La educación formal en Colombia se presta en los establecimientos educativos y se organiza por niveles y grados. Los niveles son: preescolar, básica y media.", materia: "educacion,formal,niveles,grados,preescolar,basica,media", fuente: "Congreso de Colombia" },

  // Decreto 804/1996 - Etnoeducación
  { id: "decreto-804-1996-1", tipo: "Decreto", numero: "804", anio: 1996, titulo: "Decreto 804 de 1996 - Etnoeducación", articulo: "1", contenido: "La etnoeducación es el servicio educativo formal que se imparte a las comunidades indígenas, afrocolombianas y raizales, en los establecimientos educativos de sus territorios, con participación y gestión de dichas comunidades.", materia: "etnoeducacion,indigenas,afrocolombianos,raizales,territorios", fuente: "Presidencia de la República" },
  { id: "decreto-804-1996-2", tipo: "Decreto", numero: "804", anio: 1996, titulo: "Decreto 804 de 1996 - Etnoeducación", articulo: "2", contenido: "La educación de las comunidades étnicas se orientará por los principios de participación, integralidad, diversidad lingüística, pertinencia, interculturalidad, flexibilidad y progresividad.", materia: "etnoeducacion,principios,participacion,diversidad,interculturalidad", fuente: "Presidencia de la República" },

  // Ley 70/1993 - Comunidades Negras
  { id: "ley-70-1993-1", tipo: "Ley", numero: "70", anio: 1993, titulo: "Ley 70 de 1993 - Comunidades Negras", articulo: "1", contenido: "La presente ley tiene por objeto reconocer a las comunidades negras que han venido ocupando tierras baldías en las zonas rurales ribereñas de los ríos de la Cuenca del Pacífico, el derecho a la propiedad colectiva.", materia: "comunidades,negras,propiedad,colectiva,pacifico", fuente: "Congreso de Colombia" },

  // Ley 21/1991 - Convenio 169 OIT
  { id: "ley-21-1991-1", tipo: "Ley", numero: "21", anio: 1991, titulo: "Ley 21 de 1991 - Convenio 169 OIT", articulo: "1", contenido: "Apruébase el Convenio 169 sobre Pueblos Indígenas y Tribales en Países Independientes, adoptado por la OIT. Los pueblos indígenas tienen derecho a mantener y fortalecer sus propias instituciones y culturas.", materia: "convenio,169,OIT,pueblos,indigenas,culturas,derechos", fuente: "Congreso de Colombia" },
  { id: "ley-21-1991-2", tipo: "Ley", numero: "21", anio: 1991, titulo: "Ley 21 de 1991 - Convenio 169 OIT", articulo: "2", contenido: "Los gobiernos deberán asumir la responsabilidad de desarrollar, con la participación de los pueblos interesados, una acción coordinada y sistemática con miras a proteger los derechos de esos pueblos.", materia: "convenio,169,OIT,gobiernos,responsabilidad,proteccion,derechos", fuente: "Congreso de Colombia" },
];

async function seed() {
  console.log("🌱 Iniciando seed de normas...\n");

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
      console.log(`✅ ${norma.tipo} ${norma.numero}/${norma.anio}, Art. ${norma.articulo}`);
    } catch (error: any) {
      errores++;
      console.error(`❌ Error en ${norma.id}: ${error.message}`);
    }
  }

  console.log(`\n🎉 Seed completado!`);
  console.log(`   ✅ Insertados: ${insertados}`);
  console.log(`   ❌ Errores: ${errores}`);
  console.log(`   📊 Total: ${normas.length}`);

  // Verificar total en base de datos
  const result = await db.execute("SELECT COUNT(*) as total FROM normas");
  console.log(`\n📚 Total de normas en la base: ${result.rows[0].total}`);

  process.exit(0);
}

seed().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});