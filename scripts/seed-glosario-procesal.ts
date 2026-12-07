import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const glosario = [
  { id: "g-proc-1", termino: "Demanda", definicion: "Escrito inicial mediante el cual se promueve un proceso judicial, exponiendo los hechos, fundamentos de derecho y pretensiones del demandante.", area: "procedimental", sinonimos: "libelo, escrito inicial, querella", ejemplo: "El abogado presentó la demanda ante el Juzgado Civil del Circuito." },
  { id: "g-proc-2", termino: "Contestación de la Demanda", definicion: "Acto procesal mediante el cual el demandado responde a la demanda, aceptando o negando los hechos y proponiendo excepciones.", area: "procedimental", sinonimos: "contestación, respuesta, alegatos de contestación", ejemplo: "El demandado contestó la demanda dentro del término legal de veinte días." },
  { id: "g-proc-3", termino: "Sentencia", definicion: "Decisión judicial que pone fin a un proceso o a una instancia, resolviendo las pretensiones de las partes.", area: "procedimental", sinonimos: "fallo, decisión judicial, providencia", ejemplo: "La sentencia condenó al demandado al pago de la indemnización." },
  { id: "g-proc-4", termino: "Apelación", definicion: "Recurso ordinario mediante el cual se solicita al superior jerárquico que revise la decisión del juez de primera instancia.", area: "procedimental", sinonimos: "recurso de apelación, alzada", ejemplo: "Se interpuso recurso de apelación contra la sentencia de primera instancia." },
  { id: "g-proc-5", termino: "Cosa Juzgada", definicion: "Efecto jurídico de una sentencia definitiva que impide volver a juzgar el mismo asunto entre las mismas partes.", area: "procedimental", sinonimos: "res judicata, autoridad de cosa juzgada", ejemplo: "La sentencia tiene calidad de cosa juzgada y no puede ser modificada." },
  { id: "g-proc-6", termino: "Medida Cautelar", definicion: "Decisión judicial provisional que busca asegurar el cumplimiento de la obligación o proteger derechos durante el proceso.", area: "procedimental", sinonimos: "medida provisional, medida preventiva", ejemplo: "Se decretó medida cautelar de embargo sobre los bienes del demandado." },
  { id: "g-proc-7", termino: "Conciliación", definicion: "Mecanismo alternativo de solución de conflictos donde las partes, con ayuda de un conciliador, llegan a un acuerdo.", area: "procedimental", sinonimos: "conciliación extrajudicial, arreglo directo", ejemplo: "Las partes acudieron a conciliación y llegaron a un acuerdo transaccional." },
  { id: "g-proc-8", termino: "Recurso de Reposición", definicion: "Recurso que se interpone ante el mismo funcionario que profirió la decisión, para que la modifique o revoque.", area: "procedimental", sinonimos: "reposición, recurso de reconsideración", ejemplo: "Se interpuso recurso de reposición contra el auto que negó las pruebas." },
  { id: "g-proc-9", termino: "Notificación", definicion: "Acto procesal mediante el cual se pone en conocimiento de las partes las decisiones judiciales.", area: "procedimental", sinonimos: "notificación personal, notificación por estado", ejemplo: "La sentencia debe notificarse personalmente a las partes." },
  { id: "g-proc-10", termino: "Término Procesal", definicion: "Plazo legal o judicial dentro del cual debe realizarse un acto procesal. Su vencimiento produce la preclusión.", area: "procedimental", sinonimos: "plazo, término, dilación", ejemplo: "El término para contestar la demanda es de veinte días hábiles." },
  { id: "g-proc-11", termino: "Excepciones", definicion: "Defensas que el demandado opone a las pretensiones del demandante, que pueden ser de fondo o de forma.", area: "procedimental", sinonimos: "defensas, excepciones previas, excepciones de mérito", ejemplo: "El demandado propuso excepción de prescripción extintiva." },
  { id: "g-proc-12", termino: "Prueba Pericial", definicion: "Medio de prueba que consiste en el dictamen de un experto sobre hechos que requieren conocimientos especializados.", area: "procedimental", sinonimos: "peritaje, dictamen pericial", ejemplo: "Se decretó prueba pericial médica para determinar la incapacidad." },
  { id: "g-proc-13", termino: "Audiencia Preliminar", definicion: "Acto procesal donde se sanea el proceso, se fijan los puntos en discordia y se concilia entre las partes.", area: "procedimental", sinonimos: "audiencia de conciliación, audiencia inicial", ejemplo: "En la audiencia preliminar las partes no llegaron a un acuerdo conciliatorio." },
  { id: "g-proc-14", termino: "Preclusión", definicion: "Pérdida de la oportunidad de realizar un acto procesal por haber vencido el término legal o judicial.", area: "procedimental", sinonimos: "extinción, caducidad procesal", ejemplo: "Operó la preclusión de la etapa probatoria al vencerse el término." },
  { id: "g-proc-15", termino: "Litispendencia", definicion: "Situación que se presenta cuando existe un proceso en curso sobre el mismo objeto entre las mismas partes.", area: "procedimental", sinonimos: "pendencia de litigio", ejemplo: "Se alegó litispendencia porque ya existe un proceso sobre el mismo asunto." },
  { id: "g-proc-16", termino: "Fuerza Ejecutoria", definicion: "Estado de una providencia judicial contra la cual no proceden recursos ordinarios, haciéndola definitiva e irrevocable.", area: "procedimental", sinonimos: "ejecutoria, firmeza", ejemplo: "La sentencia quedó en firme al no interponerse recursos." },
  { id: "g-proc-17", termino: "Recurso de Casación", definicion: "Recurso extraordinario que busca la unificación de la jurisprudencia y la corrección de errores de derecho.", area: "procedimental", sinonimos: "casación, recurso extraordinario", ejemplo: "Se interpuso recurso de casación ante la Corte Suprema de Justicia." },
  { id: "g-proc-18", termino: "Tutela", definicion: "Mecanismo judicial preferente y sumario para la protección inmediata de derechos fundamentales vulnerados o amenazados.", area: "procedimental", sinonimos: "acción de tutela, amparo constitucional", ejemplo: "Se interpuso acción de tutela contra la EPS por negación del servicio de salud." },
];

async function seed() {
  console.log("🌱 Iniciando seed de glosario procesal...\n");

  let insertados = 0;
  let existentes = 0;
  let errores = 0;

  for (const g of glosario) {
    try {
      const check = await db.execute({
        sql: "SELECT id FROM glosario WHERE id = ?",
        args: [g.id],
      });

      if (check.rows.length > 0) {
        console.log(`⏭️  ${g.termino} - Ya existe`);
        existentes++;
        continue;
      }

      await db.execute({
        sql: `INSERT INTO glosario (id, termino, definicion, area, sinonimos, ejemplo) 
              VALUES (?, ?, ?, ?, ?, ?)`,
        args: [g.id, g.termino, g.definicion, g.area, g.sinonimos, g.ejemplo],
      });
      insertados++;
      console.log(`✅ ${g.termino} (Procesal)`);
    } catch (error: any) {
      errores++;
      console.error(`❌ Error en ${g.id}: ${error.message}`);
    }
  }

  console.log(`\n🎉 Seed completado!`);
  console.log(`   ✅ Insertados: ${insertados}`);
  console.log(`   ⏭️  Ya existían: ${existentes}`);
  console.log(`   ❌ Errores: ${errores}`);

  const result = await db.execute("SELECT COUNT(*) as total FROM glosario");
  console.log(`\n📖 Total de términos en el glosario: ${result.rows[0].total}`);

  const procResult = await db.execute("SELECT COUNT(*) as total FROM glosario WHERE area LIKE '%procedimental%'");
  console.log(`⚖️ Términos procesales: ${procResult.rows[0].total}`);

  process.exit(0);
}

seed().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});