import { createClient } from "@libsql/client";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const CTA = "📲 ¿Tu caso es parecido? Escríbeme por WhatsApp: [TU NÚMERO]";
const DISCLAIMER = "⚖ Información general, no constituye asesoría legal.";

const posts = [
  // ===== DESPIDOS Y DERECHOS LABORALES (1-12) =====
  { numero: 1, categoria: "Despidos y derechos laborales", titulo: "¿Te despidieron sin justa causa? Esto es lo que debes revisar", contenido: "Si te despidieron sin una causa justa, puedes tener derecho a una indemnización además de tu liquidación.\n✅ La justa causa debe estar escrita en la carta de despido.\n✅ El valor depende del tipo de contrato, tu salario y el tiempo trabajado.\n✅ Guarda tu contrato, desprendibles y la carta." },
  { numero: 2, categoria: "Despidos y derechos laborales", titulo: "Lo que te deben pagar cuando termina tu contrato", contenido: "Al terminar tu contrato, sea cual sea la causa, te deben pagar:\n💰 Salarios pendientes\n💰 Cesantías e intereses\n💰 Prima de servicios proporcional\n💰 Vacaciones pendientes\nRevisa tu liquidación con calma antes de firmar. Si algo no cuadra, pregunta." },
  { numero: 3, categoria: "Despidos y derechos laborales", titulo: "Cesantías: lo que tu empleador debe hacer cada año", contenido: "Las cesantías equivalen, en general, a un mes de salario por año trabajado.\n📅 Tu empleador debe consignarlas en tu fondo antes del 14 de febrero.\n⚠ Si no lo hace, puede deber una sanción por cada día de retraso.\nConsulta tu fondo y verifica que te las hayan consignado." },
  { numero: 4, categoria: "Despidos y derechos laborales", titulo: "Prima de servicios: ¿te la están pagando bien?", contenido: "La prima es un pago adicional que, en general, equivale a 15 días de salario por semestre.\n📅 Se paga a más tardar el 30 de junio y el 20 de diciembre.\nSi trabajaste menos de un semestre, te corresponde la parte proporcional.\nRevisa tus desprendibles." },
  { numero: 5, categoria: "Despidos y derechos laborales", titulo: "Vacaciones: tus derechos que muchos desconocen", contenido: "Por cada año trabajado tienes derecho a 15 días hábiles de vacaciones remuneradas.\n🌴 Lo normal es que las disfrutes, no que te las paguen en dinero.\n🌴 La compensación en dinero solo aplica a una parte de ellas.\nSi nunca las has tomado, pregunta cómo estás." },
  { numero: 6, categoria: "Despidos y derechos laborales", titulo: "Embarazo y trabajo: lo que debes saber", contenido: "Si estás embarazada o en periodo de lactancia, la ley te da una protección especial frente al despido.\n🤰 Un despido en esa situación puede tener consecuencias para el empleador.\n🤰 Tienes derecho a licencia de maternidad.\nNo firmes renuncias bajo presión." },
  { numero: 7, categoria: "Despidos y derechos laborales", titulo: "¿No firmaste contrato? Igual puedes tener derechos", contenido: "El contrato de trabajo no necesita estar escrito para existir.\nSi trabajas para alguien, cumples órdenes y recibes un pago, puede existir una relación laboral aunque nunca hayas firmado nada.\n📌 Guarda mensajes, fotos, comprobantes de pago y horarios que lo prueben." },
  { numero: 8, categoria: "Despidos y derechos laborales", titulo: "¿Contrato de prestación de servicios o contrato laboral?", contenido: "Muchas personas firman 'prestación de servicios' pero trabajan como empleados: horario fijo, jefe que da órdenes y herramientas del empleador.\nCuando la realidad es laboral, la ley da prioridad a la realidad sobre el papel.\nSi te pasa, no te quedes con la duda." },
  { numero: 9, categoria: "Despidos y derechos laborales", titulo: "Horas extra y recargos: ¿te las pagan?", contenido: "Trabajar horas extra, de noche, domingos o festivos suele pagarse con recargo.\n⏰ Anota tus horarios reales cada semana.\n⏰ Compara tu desprendible con las horas trabajadas.\nLos porcentajes han cambiado con las reformas; verifica los vigentes." },
  { numero: 10, categoria: "Despidos y derechos laborales", titulo: "¿Tu empleador no te afilió a seguridad social?", contenido: "Tu empleador debe afiliarte a salud, pensión y riesgos laborales desde el primer día.\nSi no lo hizo, tu salud y tu pensión pueden verse afectadas.\n✅ Pide tu historia laboral y revisa tus cotizaciones.\n✅ Guarda los desprendibles que muestren los aportes." },
  { numero: 11, categoria: "Despidos y derechos laborales", titulo: "Enfermedad o incapacidad: ¿pueden despedirte?", contenido: "Si tienes una condición de salud que limita tu trabajo, la ley ofrece una protección reforzada frente al despido.\nEn esos casos, el empleador normalmente necesita autorización previa del Ministerio de Trabajo.\nGuarda tus incapacidades e historia clínica relacionada." },
  { numero: 12, categoria: "Despidos y derechos laborales", titulo: "Antes de firmar tu liquidación, lee esto", contenido: "Al firmar tu liquidación o un acuerdo de terminación podrías renunciar a reclamos futuros.\n🔎 Revisa que incluya cesantías, intereses, prima y vacaciones.\n🔎 Verifica el salario con el que calcularon.\n🔎 Pide la copia firmada.\nSi algo no cuadra, consulta antes de firmar." },

  // ===== PENSIÓN (13-20) =====
  { numero: 13, categoria: "Pensión", titulo: "¿Cuándo te puedes pensionar? Depende de tu caso", contenido: "Para pensionarte se exige una edad y un número de semanas cotizadas, y eso depende de tu régimen y de la ley que te aplique.\nCon las reformas, las reglas han cambiado.\n📌 Lo primero: pide tu historia laboral.\n📌 Lo segundo: revisa cuántas semanas tienes." },
  { numero: 14, categoria: "Pensión", titulo: "Colpensiones o fondo privado: ¿cuál te conviene?", contenido: "No hay una respuesta única: depende de tu edad, tu salario y tus semanas.\n⚠ El traslado entre regímenes tiene reglas y plazos; cerca de la edad de pensión puede no ser posible.\nAntes de decidir, pide asesoría sobre tu caso." },
  { numero: 15, categoria: "Pensión", titulo: "Pide tu historia laboral: errores que pueden costarte años", contenido: "Tu historia laboral muestra las semanas cotizadas.\n🔎 A veces faltan semanas porque el empleador no pagó o pagó mal.\n🔎 Revisa que aparezcan todos tus empleadores.\nSi hay errores, se pueden reclamar. Mientras antes, mejor." },
  { numero: 16, categoria: "Pensión", titulo: "Murió tu esposo/a o compañero/a: ¿tienes derecho a pensión?", contenido: "La pensión de sobrevivientes puede corresponder al cónyuge o compañero/a permanente y a los hijos, según el caso.\nSe revisan requisitos como la convivencia y las cotizaciones.\n📌 Reúne registro de defunción, registro civil y pruebas de convivencia." },
  { numero: 17, categoria: "Pensión", titulo: "Pensión de invalidez: lo básico", contenido: "Si una enfermedad o accidente te quita parte importante de tu capacidad de trabajar, puedes tener derecho a pensión de invalidez.\nSe califica la pérdida de capacidad laboral y se revisan requisitos de cotización.\nGuarda tu historia clínica y dictámenes." },
  { numero: 18, categoria: "Pensión", titulo: "¿Te negaron la pensión? No es el final", contenido: "Una respuesta negativa suele poder controvertirse.\n📌 Revisa por qué te la negaron.\n📌 Hay recursos dentro de la misma entidad, con plazos cortos.\n📌 Después puede haber otras vías.\nNo dejes vencer los plazos." },
  { numero: 19, categoria: "Pensión", titulo: "No completaste las semanas: ¿qué opciones hay?", contenido: "Si llegaste a la edad sin las semanas necesarias, no siempre se pierde todo.\nSegún tu régimen, puede existir una devolución de lo cotizado u otras alternativas.\nAntes de pedir cualquier cosa, consulta: lo que elijas puede ser difícil de revertir." },
  { numero: 20, categoria: "Pensión", titulo: "Trabajas por tu cuenta: tu pensión también depende de ti", contenido: "Si eres independiente, tú debes pagar tus aportes a salud, pensión y riesgos si corresponde.\n📌 Hazlo todos los meses.\n📌 Guarda los comprobantes.\nCada mes sin cotizar es tiempo que no cuenta para tu pensión." },

  // ===== ALIMENTOS Y FAMILIA (21-30) =====
  { numero: 21, categoria: "Alimentos y familia", titulo: "Cuota alimentaria: ¿hasta cuándo se debe?", contenido: "La obligación alimentaria con los hijos no termina automáticamente a los 18 años.\nPuede continuar si el hijo sigue estudiando y depende económicamente de sus padres.\nCada caso se revisa. No dejes de pagar sin una decisión formal." },
  { numero: 22, categoria: "Alimentos y familia", titulo: "¿Cómo se fija la cuota de alimentos?", contenido: "La cuota se puede acordar en una conciliación o fijar por un juez.\nSe tienen en cuenta dos cosas: lo que necesita el niño y lo que puede pagar quien debe.\n📌 Reúne gastos del menor y pruebas de los ingresos del obligado." },
  { numero: 23, categoria: "Alimentos y familia", titulo: "Si no te pagan alimentos, hay consecuencias", contenido: "El incumplimiento de la cuota alimentaria puede acarrear:\n⚖ Embargo de una parte del salario\n⚖ Reporte en el registro de deudores alimentarios morosos\n⚖ Responsabilidad penal en casos de inasistencia alimentaria\nGuarda el acta de la cuota y los soportes de lo no pagado." },
  { numero: 24, categoria: "Alimentos y familia", titulo: "¿Quieres reducir tu cuota de alimentos?", contenido: "Si tu situación económica cambió de forma importante, puedes pedir reducir la cuota.\n⚠ Mientras no haya una decisión, la cuota actual sigue vigente.\n⚠ Dejar de pagar por tu cuenta puede traer problemas.\nReúne pruebas del cambio de tu situación." },
  { numero: 25, categoria: "Alimentos y familia", titulo: "¿Necesitas aumentar la cuota de alimentos?", contenido: "Si el niño creció, sus gastos subieron o los ingresos del obligado aumentaron, se puede pedir ajustar la cuota.\n📌 Anota los gastos reales del menor.\n📌 Reúne pruebas de los ingresos del otro padre o madre." },
  { numero: 26, categoria: "Alimentos y familia", titulo: "Custodia y visitas: lo que se tiene en cuenta", contenido: "En custodia y visitas se busca el bienestar del niño, no el gusto de los adultos.\n👨‍👩‍👧 Ambos padres conservan responsabilidades.\n👨‍👩‍👧 Lo mejor es acordar un régimen claro de visitas.\nSi no hay acuerdo, se puede definir con ayuda de una autoridad." },
  { numero: 27, categoria: "Alimentos y familia", titulo: "Divorcio: ¿notaría o juez?", contenido: "Si ambos están de acuerdo, el divorcio puede tramitarse en notaría; si no, se hace ante un juez.\nCuando hay hijos menores, hay requisitos adicionales.\nAntes de firmar nada, revisa bien los acuerdos sobre bienes, hijos y alimentos." },
  { numero: 28, categoria: "Alimentos y familia", titulo: "Unión marital de hecho: ¿cuándo genera derechos?", contenido: "Convivir con tu pareja puede generar derechos si la unión es singular y permanente.\nLa sociedad patrimonial suele exigir 2 años de convivencia.\n📌 Guarda pruebas: fotos, mensajes, afiliaciones, testigos y contratos conjuntos." },
  { numero: 29, categoria: "Alimentos y familia", titulo: "Murió un familiar: ¿qué es la sucesión?", contenido: "La sucesión es el trámite para repartir los bienes de quien falleció.\nSi hay acuerdo entre herederos, puede hacerse en notaría; si no, ante un juez.\n📌 Reúne el registro de defunción, los registros civiles y los papeles de los bienes." },
  { numero: 30, categoria: "Alimentos y familia", titulo: "Violencia en el hogar: tienes opciones", contenido: "Si vives violencia intrafamiliar, puedes pedir medidas de protección en una comisaría de familia.\nNo tienes que aguantar.\n📞 Si estás en peligro ahora, llama al 123.\nGuarda mensajes, fotos y denuncias. Tu seguridad es lo primero." },

  // ===== TUTELA Y DERECHOS (31-38) =====
  { numero: 31, categoria: "Tutela y derechos", titulo: "¿Qué es una tutela y para qué sirve?", contenido: "La tutela es un mecanismo para proteger tus derechos fundamentales cuando están siendo vulnerados o amenazados.\n✅ No necesitas abogado para presentarla.\n✅ El juez debe decidir en un plazo corto, en general 10 días hábiles.\nPero no sirve para todo: depende de tu caso." },
  { numero: 32, categoria: "Tutela y derechos", titulo: "¿Cuándo SÍ procede una tutela?", contenido: "Suele proceder cuando:\n👉 Se vulnera un derecho fundamental\n👉 No tienes otro medio eficaz para protegerlo\n👉 Actúas dentro de un tiempo razonable\nSi hay otra vía rápida y eficaz, el juez puede decir que no procede." },
  { numero: 33, categoria: "Tutela y derechos", titulo: "Tu EPS te negó un medicamento o cirugía", contenido: "Si tu EPS te niega algo que tu médico ordenó, no te quedes callado.\n📌 Pide la negativa por escrito.\n📌 Guarda la orden médica y tu historia clínica.\n📌 Reclama ante la EPS y la Superintendencia de Salud.\nEn algunos casos, la tutela puede ser una opción." },
  { numero: 34, categoria: "Tutela y derechos", titulo: "Derecho de petición: te deben responder", contenido: "Puedes pedir información o una decisión a una entidad por escrito.\n⏱ Como regla general, deben responder en 15 días hábiles, aunque algunos casos tienen otros plazos.\nSi no responden o responden con evasivas, hay mecanismos para reclamar." },
  { numero: 35, categoria: "Tutela y derechos", titulo: "Cómo redactar un derecho de petición", contenido: "Incluye:\n👉 Tus datos y dirección de respuesta\n👉 Lo que pides, de forma clara\n👉 Los hechos que lo motivan\n👉 Los documentos que anexas\nGuarda siempre la constancia de radicado." },
  { numero: 36, categoria: "Tutela y derechos", titulo: "Estás reportado por una deuda que ya pagaste", contenido: "Si sigues reportado en centrales de riesgo por una deuda que ya pagaste, puedes reclamar.\n📌 Pide a la entidad que corrija el reporte.\n📌 Guarda el paz y salvo.\nSi no corrigen, hay otras vías. Los datos negativos no duran para siempre." },
  { numero: 37, categoria: "Tutela y derechos", titulo: "Compraste algo y no funciona: la garantía existe", contenido: "Los productos deben cumplir lo que prometen. Si fallan, tienes derecho a reclamar la garantía.\n🧾 Guarda factura y empaque.\n🧾 Reclama por escrito.\nSi no te atienden, puedes acudir a la Superintendencia de Industria y Comercio." },
  { numero: 38, categoria: "Tutela y derechos", titulo: "Te citaron a una audiencia de conciliación: no la ignores", contenido: "Si te citan a conciliación, atender la cita suele ser importante.\nFaltar sin justificación puede traer consecuencias, según el caso.\n📌 Lleva tus documentos y piensa qué propuesta puedes aceptar.\nUn buen acuerdo puede ahorrarte un proceso largo." },

  // ===== DEUDAS Y COBROS (39-48) =====
  { numero: 39, categoria: "Deudas y cobros", titulo: "Te llaman a toda hora a cobrar: hay horarios", contenido: "La ley limita cuándo pueden contactarte para cobrarte.\n📞 En general, de lunes a viernes de 7 a. m. a 7 p. m. y sábados de 8 a. m. a 3 p. m.\n📞 No domingos ni festivos.\nSi lo incumplen, guarda capturas y registros de llamadas." },
  { numero: 40, categoria: "Deudas y cobros", titulo: "Lo que un cobrador NO puede hacer", contenido: "Pueden recordarte tu deuda, pero no deben:\n🚫 Amenazarte o insultarte\n🚫 Hablar de tu deuda con tu familia o jefe para presionarte\n🚫 Hacerse pasar por abogados o autoridades\nSi lo hacen, guarda las pruebas." },
  { numero: 41, categoria: "Deudas y cobros", titulo: "¿Tu deuda ya prescribió?", contenido: "Las deudas no se cobran para siempre. Los títulos como pagarés y letras de cambio tienen plazos de prescripción.\n⏳ Pero la prescripción se puede interrumpir.\n⏳ Y no todas las deudas prescriben igual.\nAntes de asumir que prescribió, revisa tu caso." },
  { numero: 42, categoria: "Deudas y cobros", titulo: "La prescripción no se declara sola", contenido: "Aunque tu deuda esté vieja, el juez no suele declarar la prescripción de oficio: normalmente debe alegarla quien está siendo cobrado.\nPor eso, si te demandan, es importante contestar a tiempo.\nIgnorar una demanda es el peor error." },
  { numero: 43, categoria: "Deudas y cobros", titulo: "¿Te pueden embargar el sueldo?", contenido: "Sí, pero con límites.\n💰 El salario mínimo es, en general, inembargable.\n💰 Sobre el excedente se puede embargar solo una parte.\n💰 Para alimentos, el límite es mayor.\nSi te embargaron de más, se puede reclamar." },
  { numero: 44, categoria: "Deudas y cobros", titulo: "Te llegó una demanda por una deuda: haz esto ya", contenido: "No la ignores. En un proceso ejecutivo los plazos son cortos, por ejemplo unos 10 días hábiles para defenderte una vez notificado.\n📌 Anota la fecha en que te notificaron.\n📌 Reúne tus pagos y documentos.\nDejar vencer el plazo puede costarte caro." },
  { numero: 45, categoria: "Deudas y cobros", titulo: "Si no contestas la demanda, pasa esto", contenido: "Si no respondes a tiempo, el juzgado puede seguir el proceso sin tus argumentos.\nEn un cobro, eso puede llevar a embargos y a que se ordene seguir adelante con la ejecución.\n✅ Contesta dentro del plazo.\n✅ Aporta tus pruebas." },
  { numero: 46, categoria: "Deudas y cobros", titulo: "Reporte negativo en centrales: ¿cuánto dura?", contenido: "El dato negativo no dura para siempre. Hay límites de tiempo, que dependen de la mora y de si pagaste.\n📌 Pide tu reporte.\n📌 Si ya pagaste y sigue ahí, reclama.\nVerifica la regla vigente para tu caso." },
  { numero: 47, categoria: "Deudas y cobros", titulo: "Insolvencia de persona natural: una salida cuando no puedes pagar", contenido: "Si debes a varios acreedores y no logras pagar, existe un procedimiento para negociar tus deudas con ellos.\n📌 Se tramita ante un centro de conciliación.\n📌 Puede detener cobros mientras se negocia, según el caso.\nNo es para todos; depende de tu situación." },
  { numero: 48, categoria: "Deudas y cobros", titulo: "Vas a firmar como codeudor: lee esto antes", contenido: "Ser codeudor o fiador no es 'solo una firma'.\n⚠ Si el deudor no paga, pueden cobrarte a ti.\n⚠ Tus bienes y tu historial crediticio pueden verse afectados.\nAntes de firmar, lee el documento completo y pregunta por lo que no entiendas." },

  // ===== ARRIENDOS (49-56) =====
  { numero: 49, categoria: "Arriendos", titulo: "Antes de firmar un contrato de arriendo, revisa esto", contenido: "Antes de firmar, verifica:\n📝 Valor del canon y cómo se incrementa\n📝 Duración y condiciones de terminación\n📝 Estado del inmueble, con fotos\n📝 Quién paga reparaciones y servicios\nY guarda una copia firmada." },
  { numero: 50, categoria: "Arriendos", titulo: "¿Cuánto pueden subirte el arriendo?", contenido: "En vivienda urbana, el canon puede ajustarse una vez cada año y hay un tope relacionado con el IPC.\n📌 Revisa lo que dice tu contrato.\n📌 Compara con la regla legal vigente.\nSi te cobran de más, puedes reclamar." },
  { numero: 51, categoria: "Arriendos", titulo: "¿Te piden depósito para arrendar?", contenido: "En vivienda urbana, la ley limita lo que pueden exigirte como garantía en dinero.\nAntes de pagar un depósito, pide por escrito el concepto y las condiciones de devolución.\nGuarda recibos y copia del contrato." },
  { numero: 52, categoria: "Arriendos", titulo: "Nadie puede sacarte de tu vivienda a la fuerza", contenido: "Aunque debas arriendo, el arrendador no puede sacarte a la fuerza, cambiar guardas ni cortar servicios.\nPara recuperar el inmueble debe hacerlo por la vía legal, con un proceso.\nSi te están presionando, guarda pruebas y busca orientación." },
  { numero: 53, categoria: "Arriendos", titulo: "Atrasado con el arriendo: qué hacer", contenido: "Si vas atrasado, lo más sensato es:\n📞 Hablar con el arrendador\n📝 Dejar acuerdos por escrito\n🧾 Guardar los comprobantes de pago\nEl no pago puede llevar a un proceso. Actuar pronto da más opciones." },
  { numero: 54, categoria: "Arriendos", titulo: "¿Quién paga las reparaciones del inmueble?", contenido: "En general:\n🔧 El arrendador responde por daños estructurales y necesarios.\n🔧 El arrendatario por los daños locativos causados por el uso.\nRevisa tu contrato y avisa los daños por escrito, con fotos." },
  { numero: 55, categoria: "Arriendos", titulo: "¿Quieres terminar tu contrato antes de tiempo?", contenido: "Terminar antes puede generar costos si no sigues el procedimiento.\n📅 Revisa el preaviso y las cláusulas de tu contrato.\n📅 Avisa siempre por escrito.\nAntes de decidir, consulta para saber qué te podrían cobrar." },
  { numero: 56, categoria: "Arriendos", titulo: "Al entregar el inmueble: protege tu dinero", contenido: "Antes de entregar:\n📸 Toma fotos y video del estado\n📝 Pide acta de entrega firmada\n🧾 Paga los servicios y guarda los paz y salvos\nAsí evitas cobros inesperados después." },

  // ===== SITUACIONES DEL DÍA A DÍA (57-60) =====
  { numero: 57, categoria: "Situaciones del día a día", titulo: "Tuviste un accidente de tránsito: pasos clave", contenido: "👉 Atiende primero a los lesionados y llama a las autoridades.\n👉 Toma fotos y datos de los involucrados y testigos.\n👉 Reporta a tu aseguradora.\n👉 No firmes acuerdos que no entiendas.\nGuarda todos los documentos del caso." },
  { numero: 58, categoria: "Situaciones del día a día", titulo: "Compraste por internet y te arrepentiste", contenido: "En compras a distancia, la ley suele dar un plazo corto para retractarte, en general 5 días hábiles.\n🛒 Escribe al vendedor cuanto antes.\n🛒 Guarda el comprobante.\nHay excepciones; revisa el tipo de producto o servicio." },
  { numero: 59, categoria: "Situaciones del día a día", titulo: "Antes de firmar CUALQUIER contrato", contenido: "No firmes sin revisar:\n📝 Quiénes son las partes\n📝 Qué te obligas a hacer y a pagar\n📝 Cuánto dura y cómo se termina\n📝 Multas, intereses y penalidades\nY pide siempre una copia firmada." },
  { numero: 60, categoria: "Situaciones del día a día", titulo: "5 señales de que necesitas un abogado", contenido: "👉 Te llegó una demanda o citación\n👉 Vas a firmar un acuerdo importante\n👉 Te despidieron o no te pagan lo debido\n👉 Hay plazos corriendo en tu contra\n👉 Tienes dudas y mucho en juego\nConsultar a tiempo suele costar menos que arreglarlo tarde." },
];

async function main() {
  console.log("🚀 Iniciando seed de kits de marketing (60 posts)...\n");
  
  let creadas = 0;
  let saltadas = 0;
  let errores = 0;

  for (const post of posts) {
    try {
      const existe = await db.execute({
        sql: "SELECT id FROM kits_marketing WHERE numero = ?",
        args: [post.numero],
      });

      if (existe.rows.length > 0) {
        saltadas++;
        continue;
      }

      const id = `post-${String(post.numero).padStart(3, "0")}`;
      
      await db.execute({
        sql: `INSERT INTO kits_marketing 
              (id, numero, categoria, titulo, contenido, cta, disclaimer, activo, created_at) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          id,
          post.numero,
          post.categoria,
          post.titulo,
          post.contenido,
          CTA,
          DISCLAIMER,
          1,
          new Date().toISOString(),
        ],
      });

      creadas++;
      console.log(`✅ Post ${post.numero}: ${post.titulo.substring(0, 50)}...`);
    } catch (error: any) {
      errores++;
      console.error(`❌ Error en post ${post.numero}: ${error.message}`);
    }
  }

  console.log(`\n📊 Resumen:`);
  console.log(`   ✅ Creadas: ${creadas}`);
  console.log(`   ⏭️  Saltadas (ya existían): ${saltadas}`);
  console.log(`   ❌ Errores: ${errores}`);
  console.log(`   📋 Total procesadas: ${posts.length}`);

  const total = await db.execute("SELECT COUNT(*) as total FROM kits_marketing");
  console.log(`\n🧾 Total de posts en la base: ${total.rows[0].total}`);

  const porCategoria = await db.execute(
    "SELECT categoria, COUNT(*) as cantidad FROM kits_marketing GROUP BY categoria ORDER BY MIN(numero)"
  );
  console.log("\n📊 Posts por categoría:");
  for (const row of porCategoria.rows) {
    console.log(`   - ${row.categoria}: ${row.cantidad}`);
  }

  process.exit(0);
}

main().catch((error) => {
  console.error("💥 Error fatal:", error);
  process.exit(1);
});