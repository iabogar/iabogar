import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const normas = [
  // ========== LEY 100 DE 1993 - SEGURIDAD SOCIAL ==========
  { id: "ley-100-1993-1", tipo: "Ley", numero: "100", anio: 1993, titulo: "Ley 100 de 1993 - Seguridad Social", articulo: "1", contenido: "Créase el Sistema de Seguridad Social Integral, el cual tiene por objeto garantizar la efectividad del derecho fundamental a la seguridad social, mediante la ampliación progresiva de la cobertura a toda la población, mejorando la calidad en la atención y la eficiencia en el servicio.", materia: "seguridad social,salud,pensiones,riesgos profesionales", fuente: "Congreso de Colombia" },
  { id: "ley-100-1993-2", tipo: "Ley", numero: "100", anio: 1993, titulo: "Ley 100 de 1993 - Seguridad Social", articulo: "2", contenido: "El Sistema de Seguridad Social Integral tiene como objetivos: a) Garantizar la efectividad del derecho fundamental a la seguridad social; b) Ampliar la cobertura a toda la población; c) Mejorar la calidad en la atención y la eficiencia en el servicio.", materia: "seguridad social,objetivos,cobertura,calidad", fuente: "Congreso de Colombia" },
  { id: "ley-100-1993-3", tipo: "Ley", numero: "100", anio: 1993, titulo: "Ley 100 de 1993 - Seguridad Social", articulo: "12", contenido: "El Sistema General de Seguridad Social en Salud tiene por objeto regular el servicio público de salud y crear el régimen de subsidios en salud para la población pobre y vulnerable.", materia: "salud,SGSSS,subsidios,poblacion vulnerable", fuente: "Congreso de Colombia" },
  { id: "ley-100-1993-4", tipo: "Ley", numero: "100", anio: 1993, titulo: "Ley 100 de 1993 - Seguridad Social", articulo: "33", contenido: "El Sistema General de Pensiones tiene por objeto garantizar a la población el amparo contra las contingencias derivadas de la vejez, la invalidez y la muerte, mediante el reconocimiento de las pensiones y prestaciones económicas determinadas en la ley.", materia: "pensiones,vejez,invalidez,muerte,SGP", fuente: "Congreso de Colombia" },
  { id: "ley-100-1993-5", tipo: "Ley", numero: "100", anio: 1993, titulo: "Ley 100 de 1993 - Seguridad Social", articulo: "36", contenido: "La edad para acceder a la pensión de vejez será de 55 años para las mujeres y 60 años para los hombres, y se mantendrá en esos niveles hasta el 31 de diciembre de 2013.", materia: "pension,vejez,edad,mujeres,hombres", fuente: "Congreso de Colombia" },
  { id: "ley-100-1993-6", tipo: "Ley", numero: "100", anio: 1993, titulo: "Ley 100 de 1993 - Seguridad Social", articulo: "37", contenido: "Tendrán derecho a la pensión de vejez las personas que habiendo cumplido la edad establecida en el artículo anterior, acrediten el tiempo mínimo de cotización de 1000 semanas.", materia: "pension,vejez,requisitos,semanas,cotizacion", fuente: "Congreso de Colombia" },
  { id: "ley-100-1993-7", tipo: "Ley", numero: "100", anio: 1993, titulo: "Ley 100 de 1993 - Seguridad Social", articulo: "38", contenido: "La pensión mínima mensual de vejez será igual a un salario mínimo legal mensual vigente.", materia: "pension,minima,salario minimo", fuente: "Congreso de Colombia" },
  { id: "ley-100-1993-8", tipo: "Ley", numero: "100", anio: 1993, titulo: "Ley 100 de 1993 - Seguridad Social", articulo: "279", contenido: "Quedan exceptuados del régimen de seguridad social en pensiones los docentes oficiales y los miembros del Magisterio, quienes continuarán rigiéndose por las normas especiales que los regulan.", materia: "docentes,excepcion,FOMAG,regimen especial", fuente: "Congreso de Colombia" },

  // ========== LEY 1437 DE 2011 - CPACA ==========
  { id: "ley-1437-2011-1", tipo: "Ley", numero: "1437", anio: 2011, titulo: "Ley 1437 de 2011 - Código de Procedimiento Administrativo", articulo: "1", contenido: "El presente código regula los principios y reglas generales de la actividad administrativa, los procedimientos administrativos, los recursos, la actuación administrativa y los medios de protección de los derechos e intereses de los administrados.", materia: "procedimiento administrativo,CPACA,principios", fuente: "Congreso de Colombia" },
  { id: "ley-1437-2011-2", tipo: "Ley", numero: "1437", anio: 2011, titulo: "Ley 1437 de 2011 - Código de Procedimiento Administrativo", articulo: "2", contenido: "Son principios de la función administrativa: la imparcialidad, celeridad, economía, eficacia, eficiencia, participación, publicidad, coordinación, armonía y moralidad.", materia: "principios,funcion administrativa,imparcialidad,celeridad", fuente: "Congreso de Colombia" },
  { id: "ley-1437-2011-3", tipo: "Ley", numero: "1437", anio: 2011, titulo: "Ley 1437 de 2011 - Código de Procedimiento Administrativo", articulo: "5", contenido: "Las autoridades darán trato digno y respetuoso a los particulares, quienes tendrán derecho a ser oídos antes de la adopción de una decisión administrativa que los afecte.", materia: "derecho defensa,debido proceso,trato digno", fuente: "Congreso de Colombia" },
  { id: "ley-1437-2011-4", tipo: "Ley", numero: "1437", anio: 2011, titulo: "Ley 1437 de 2011 - Código de Procedimiento Administrativo", articulo: "137", contenido: "La nulidad y restablecimiento del derecho procede contra los actos administrativos que no sean de carácter general, cuando se estime que están en desconocimiento de un derecho del particular.", materia: "nulidad,restablecimiento derecho,actos administrativos", fuente: "Congreso de Colombia" },
  { id: "ley-1437-2011-5", tipo: "Ley", numero: "1437", anio: 2011, titulo: "Ley 1437 de 2011 - Código de Procedimiento Administrativo", articulo: "138", contenido: "La acción de nulidad y restablecimiento del derecho puede ejercerse dentro de los cuatro meses siguientes a la comunicación, publicación, notificación o ejecución del acto.", materia: "nulidad,termino,caducidad,cuatro meses", fuente: "Congreso de Colombia" },

  // ========== DECRETO 2591 DE 1991 - TUTELA ==========
  { id: "decreto-2591-1991-1", tipo: "Decreto", numero: "2591", anio: 1991, titulo: "Decreto 2591 de 1991 - Acción de Tutela", articulo: "1", contenido: "Toda persona podrá interponer la acción de tutela para reclamar ante los jueces la protección inmediata de sus derechos constitucionales fundamentales, cuando quiera que éstos resulten vulnerados o amenazados por la acción o la omisión de cualquier autoridad pública o de los particulares.", materia: "tutela,derechos fundamentales,procedencia", fuente: "Presidencia de la República" },
  { id: "decreto-2591-1991-2", tipo: "Decreto", numero: "2591", anio: 1991, titulo: "Decreto 2591 de 1991 - Acción de Tutela", articulo: "2", contenido: "La acción de tutela podrá interponerse por parte de cualquier persona, por sí misma o a través de un representante debidamente acreditado, en todo momento y lugar, mediante un procedimiento preferente y sumario.", materia: "tutela,legitimacion,procedimiento,sumario", fuente: "Presidencia de la República" },
  { id: "decreto-2591-1991-3", tipo: "Decreto", numero: "2591", anio: 1991, titulo: "Decreto 2591 de 1991 - Acción de Tutela", articulo: "5", contenido: "La acción de tutela no procederá cuando existan otros medios de defensa judicial, salvo que se utilice como mecanismo transitorio para evitar un perjuicio irremediable.", materia: "tutela,subsidiariedad,medios judiciales,perjuicio irremediable", fuente: "Presidencia de la República" },
  { id: "decreto-2591-1991-4", tipo: "Decreto", numero: "2591", anio: 1991, titulo: "Decreto 2591 de 1991 - Acción de Tutela", articulo: "6", contenido: "Toda persona que se considere vulnerada o amenazada en sus derechos fundamentales podrá presentar solicitud de tutela ante cualquier juez o tribunal competente, con preferencia de los demás trámites.", materia: "tutela,competencia,juez,preferencia", fuente: "Presidencia de la República" },
  { id: "decreto-2591-1991-5", tipo: "Decreto", numero: "2591", anio: 1991, titulo: "Decreto 2591 de 1991 - Acción de Tutela", articulo: "7", contenido: "El juez deberá fallar dentro de los diez días siguientes a la presentación de la solicitud de tutela. El fallo será de inmediato cumplimiento.", materia: "tutela,termino,fallo,10 dias,cumplimiento inmediato", fuente: "Presidencia de la República" },
  { id: "decreto-2591-1991-6", tipo: "Decreto", numero: "2591", anio: 1991, titulo: "Decreto 2591 de 1991 - Acción de Tutela", articulo: "10", contenido: "La acción de tutela podrá interponerse contra acciones u omisiones de cualquier autoridad pública, de los particulares encargados de la prestación de un servicio público, o de aquellos cuya conducta afecte gravemente el interés colectivo.", materia: "tutela,accionado,autoridad publica,particulares,servicio publico", fuente: "Presidencia de la República" },
];

async function seed() {
  console.log("🌱 Iniciando seed de normas legales...\n");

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

  const result = await db.execute("SELECT COUNT(*) as total FROM normas");
  console.log(`\n📚 Total de normas en la base: ${result.rows[0].total}`);

  process.exit(0);
}

seed().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});