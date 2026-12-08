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
  // ===== DERECHO PENAL (61-68) =====
  { numero: 61, categoria: "Derecho Penal", titulo: "¿Te denunciaron? Esto es lo que debes hacer", contenido: "Si te llega una citación o denuncia, no entres en pánico.\n📌 Lee bien de qué te acusan.\n📌 No declares sin tu abogado.\n📌 Reúne pruebas que te favorezcan.\n📌 Asiste a todas las audiencias.\nIgnorar el proceso es el peor error." },
  { numero: 62, categoria: "Derecho Penal", titulo: "¿Cuándo prescribe un delito?", contenido: "Los delitos tienen plazos de prescripción según la pena máxima.\n⏳ Delitos graves: hasta 20 años.\n⏳ Delitos menos graves: entre 3 y 10 años.\n⏳ La prescripción se puede interrumpir.\nSi crees que tu caso prescribió, consulta antes de asumir." },
  { numero: 63, categoria: "Derecho Penal", titulo: "¿Qué es la casa por cárcel?", contenido: "La detención domiciliaria permite cumplir la pena en casa en ciertos casos.\n🏠 Requiere condiciones específicas.\n🏠 No aplica para todos los delitos.\n🏠 El juez decide si te la concede.\nSi te condenaron, pregunta si calificas." },
  { numero: 64, categoria: "Derecho Penal", titulo: "¿Te capturaron? Tus derechos inmediatos", contenido: "Si te capturan, tienes derechos desde el primer momento:\n✅ Ser informado de los motivos.\n✅ Llamar a tu abogado o familiar.\n✅ Guardar silencio si quieres.\n✅ Ser tratado con dignidad.\nNo firmes nada sin leer y entender." },
  { numero: 65, categoria: "Derecho Penal", titulo: "¿Qué es la preacuerdo en un proceso penal?", contenido: "Un preacuerdo es un pacto entre la Fiscalía y el acusado para terminar el proceso más rápido.\n⚖ Puede reducir la pena.\n⚖ Requiere aceptación del juez.\n⚖ No siempre conviene.\nAntes de aceptar, analiza las consecuencias con tu abogado." },
  { numero: 66, categoria: "Derecho Penal", titulo: "¿Pueden allanar tu casa sin orden judicial?", contenido: "Como regla general, la policía necesita orden judicial para entrar a tu casa.\n🚨 Excepciones: flagrancia, riesgo inminente o tu consentimiento.\n🚨 Si entran sin orden, puede ser ilegal.\n🚨 Anota nombres, horas y lo que pasó.\nSi fue ilegal, se puede reclamar." },
  { numero: 67, categoria: "Derecho Penal", titulo: "¿Qué pasa si te declaran culpable?", contenido: "Si te condenan, tienes opciones:\n📌 Cumplir la pena.\n📌 Apelar la decisión.\n📌 Pedir beneficios como redención por trabajo o estudio.\n📌 Solicitar libertad condicional si aplicas.\nNo te quedes sin explorar tus opciones." },
  { numero: 68, categoria: "Derecho Penal", titulo: "¿Cómo borrar tus antecedentes penales?", contenido: "En Colombia, los antecedentes penales no se 'borran' fácilmente.\n⚠ Se pueden cancelar en casos específicos.\n⚠ Requiere cumplir la pena y esperar un tiempo.\n⚠ Hay un procedimiento ante la Policía Nacional.\nSi ya cumpliste, consulta si puedes solicitar la cancelación." },

  // ===== DERECHO COMERCIAL (69-74) =====
  { numero: 69, categoria: "Derecho Comercial", titulo: "¿Vas a abrir un negocio? Elige bien el tipo de sociedad", contenido: "El tipo de sociedad que elijas afecta impuestos, responsabilidad y trámites.\n🏢 SAS: flexible y popular.\n🏢 Ltda: para negocios familiares.\n🏢 SA: para empresas grandes.\n🏢 Independiente: si trabajas solo.\nAntes de constituir, compara ventajas y desventajas." },
  { numero: 70, categoria: "Derecho Comercial", titulo: "¿Qué es una SAS y por qué es tan popular?", contenido: "La Sociedad por Acciones Simplificada (SAS) es la forma más usada en Colombia.\n✅ Se constituye por documento privado.\n✅ Responsabilidad limitada al capital aportado.\n✅ Flexible para tomar decisiones.\n✅ Fácil de transformar o liquidar.\nIdeal para emprendedores y pymes." },
  { numero: 71, categoria: "Derecho Comercial", titulo: "¿Tu socio no cumple? Esto puedes hacer", contenido: "Si un socio incumple sus obligaciones, tienes opciones:\n📌 Exigir cumplimiento.\n📌 Pedir indemnización por daños.\n📌 Solicitar la exclusión del socio (si aplica).\n📌 Liquidar la sociedad si es grave.\nRevisa el acuerdo de socios y los estatutos." },
  { numero: 72, categoria: "Derecho Comercial", titulo: "¿Cómo proteger tu marca?", contenido: "Tu marca es un activo valioso. Protégela:\n🔍 Regístrala en la Superintendencia de Industria y Comercio.\n🔍 Vigila que nadie la use sin permiso.\n🔍 Renueva el registro cada 10 años.\n🔍 Usa el símbolo ® cuando esté registrada.\nNo esperar a que alguien te copie." },
  { numero: 73, categoria: "Derecho Comercial", titulo: "¿Qué hacer si tu empresa está en crisis?", contenido: "Si tu empresa no puede pagar sus deudas, existe la Ley 1116 de 2006.\n📌 Permite reorganización para negociar con acreedores.\n📌 Puede detener cobros mientras negocias.\n📌 Si no hay salida, existe la liquidación.\nActuar pronto da más opciones." },
  { numero: 74, categoria: "Derecho Comercial", titulo: "¿Firmaste un contrato comercial y no cumplen?", contenido: "Si la otra parte no cumple un contrato comercial:\n📌 Revisa las cláusulas de incumplimiento.\n📌 Notifica por escrito el incumplimiento.\n📌 Exige cumplimiento o indemnización.\n📌 Si no responde, puede haber arbitraje o proceso judicial.\nGuarda el contrato y las pruebas del incumplimiento." },

  // ===== DERECHO ADMINISTRATIVO (75-80) =====
  { numero: 75, categoria: "Derecho Administrativo", titulo: "¿La entidad no responde tu derecho de petición?", contenido: "Si una entidad pública no responde en el plazo legal (generalmente 15 días hábiles):\n⚠ Puedes interponer tutela.\n⚠ Quejarte ante la Procuraduría.\n⚠ Pedir sanciones para el funcionario.\nGuarda el radicado y la fecha de envío." },
  { numero: 76, categoria: "Derecho Administrativo", titulo: "¿Te negaron una licencia o permiso?", contenido: "Si una entidad te niega un permiso (construcción, funcionamiento, etc.):\n📌 Revisa los motivos de la negación.\n📌 Puedes interponer recurso de reposición.\n📌 Después, apelación ante el superior.\n📌 Finalmente, vía judicial si es necesario.\nNo dejes vencer los plazos." },
  { numero: 77, categoria: "Derecho Administrativo", titulo: "¿El Estado te causó un daño? Puedes reclamar", contenido: "Si una entidad pública te causó un daño (por acción u omisión):\n⚖ Puedes pedir reparación directa.\n⚖ Debes demostrar el daño y el nexo con la entidad.\n⚖ Hay plazos para reclamar.\n📌 Guarda pruebas: fotos, documentos, testigos.\nConsulta si tu caso aplica." },
  { numero: 78, categoria: "Derecho Administrativo", titulo: "¿Te multaron? Esto puedes hacer", contenido: "Si una entidad te impone una multa:\n📌 Revisa si el procedimiento fue legal.\n📌 Puedes interponer recurso de reposición.\n📌 Después, apelación.\n📌 Si la multa es injusta, se puede anular.\nNo pagues sin antes revisar si es legal." },
  { numero: 79, categoria: "Derecho Administrativo", titulo: "¿Cómo acceder a información pública?", contenido: "Cualquier persona puede pedir información a entidades públicas:\n📄 Presenta derecho de petición.\n📄 Especifica qué información necesitas.\n📄 Deben responder en 10 días hábiles.\n📄 Si no responden, hay mecanismos para reclamar.\nEs un derecho fundamental." },
  { numero: 80, categoria: "Derecho Administrativo", titulo: "¿Te despidieron de un cargo público?", contenido: "Si eres empleado público y te retiran:\n⚖ Revisa si fue por causal legal.\n⚖ Tienes derecho al debido proceso.\n⚖ Puedes impugnar la decisión.\n⚖ Si fue ilegal, puedes pedir reinstalación e indemnización.\nNo firmes renuncia sin asesoría." },

  // ===== DERECHO DEL CONSUMIDOR (81-85) =====
  { numero: 81, categoria: "Derecho del Consumidor", titulo: "¿Compraste algo y salió defectuoso?", contenido: "Si un producto no funciona como prometieron:\n🛒 Tienes derecho a la garantía.\n🛒 Puede ser cambio, reparación o devolución del dinero.\n🛒 Reclama por escrito al vendedor.\n🛒 Guarda factura y empaque.\nSi no responden, acude a la SIC." },
  { numero: 82, categoria: "Derecho del Consumidor", titulo: "¿Te cobraron de más en un servicio?", contenido: "Si detectas cobros indebidos en servicios públicos o privados:\n📌 Reclama ante la empresa por escrito.\n📌 Pide el desglose del cobro.\n📌 Si no corrigen, queja ante la Superintendencia correspondiente.\n📌 Guarda facturas y recibos.\nNo pagues lo que no debes." },
  { numero: 83, categoria: "Derecho del Consumidor", titulo: "¿Publicidad engañosa? Puedes reclamar", contenido: "Si un producto o servicio no es como lo anunciaron:\n⚠ Es publicidad engañosa.\n⚠ Puedes pedir que cumplan lo prometido o devolver el dinero.\n⚠ Reclama ante el vendedor.\n⚠ Si no responde, denuncia ante la SIC.\nGuarda la publicidad como prueba." },
  { numero: 84, categoria: "Derecho del Consumidor", titulo: "¿Te vendieron algo por internet y no llegó?", contenido: "Si compraste online y no recibes el producto:\n📦 Reclama al vendedor por escrito.\n📦 Pide devolución del dinero.\n📦 Si pagaste con tarjeta, puedes pedir chargeback.\n📦 Si no responden, denuncia ante la SIC.\nGuarda comprobantes de pago y comunicación." },
  { numero: 85, categoria: "Derecho del Consumidor", titulo: "¿Un banco te cobró comisiones no autorizadas?", contenido: "Si detectas cobros no autorizados en tu cuenta:\n💳 Reclama ante el banco por escrito.\n💳 Pide la devolución inmediata.\n💳 Si no responden, queja ante la Superintendencia Financiera.\n💳 Guarda extractos y soportes.\nTienes derecho a que te devuelvan lo cobrado indebidamente." },

  // ===== SUCESIONES Y HERENCIAS (86-90) =====
  { numero: 86, categoria: "Sucesiones y Herencias", titulo: "¿Murió un familiar sin testamento?", contenido: "Si alguien muere sin testamento, sus bienes se reparten así:\n👨‍👩‍👧 Hijos y cónyuge/compañero permanente.\n👨‍👩‍👧 Si no hay hijos, los padres.\n👨‍👩‍👧 Si no hay padres, los hermanos.\nEl trámite puede ser en notaría si hay acuerdo, o ante juez si no." },
  { numero: 87, categoria: "Sucesiones y Herencias", titulo: "¿Qué es el testamento y para qué sirve?", contenido: "El testamento es un documento donde expresas cómo quieres que se repartan tus bienes después de tu muerte.\n📝 Puedes designar herederos.\n📝 Nombrar albacea.\n📝 Reconocer hijos.\n📝 Hacer legados.\nNo es obligatorio, pero evita conflictos." },
  { numero: 88, categoria: "Sucesiones y Herencias", titulo: "¿Un heredero no quiere firmar la sucesión?", contenido: "Si un heredero se niega a firmar la sucesión en notaría:\n⚖ El trámite debe ir ante un juez.\n⚖ Es más largo y costoso.\n⚖ El juez puede nombrar un curador para el heredero ausente.\n⚖ Al final, se reparte igual.\nNo dejes el trámite parado por eso." },
  { numero: 89, categoria: "Sucesiones y Herencias", titulo: "¿Qué deudas se heredan?", contenido: "Cuando alguien muere, sus deudas no se 'heredan' directamente.\n💰 Se pagan con los bienes de la sucesión.\n💰 Los herederos solo responden hasta donde alcance la herencia.\n💰 Si la herencia es menor que las deudas, no tienes que pagar de tu bolsillo.\nRevisa el inventario antes de aceptar." },
  { numero: 90, categoria: "Sucesiones y Herencias", titulo: "¿Cuánto cuesta hacer una sucesión?", contenido: "El costo de una sucesión depende de:\n💵 Valor de los bienes (notaría o juez cobra porcentaje).\n💵 Honorarios del abogado.\n💵 Impuestos si aplican.\n💵 Gastos de avalúos y certificados.\nEn notaría suele ser más rápido y económico si hay acuerdo." },

  // ===== DERECHO TRIBUTARIO BÁSICO (91-95) =====
  { numero: 91, categoria: "Derecho Tributario Básico", titulo: "¿Te llegó una liquidación oficial de la DIAN?", contenido: "Si la DIAN te envía una liquidación oficial:\n📌 Revisa los cálculos y las cifras.\n📌 Tienes plazo para responder (generalmente 2 meses).\n📌 Puedes estar de acuerdo o presentar objeción.\n📌 Si no respondes, queda en firme.\nNo dejes vencer el plazo." },
  { numero: 92, categoria: "Derecho Tributario Básico", titulo: "¿No declaraste renta y te llegó una sanción?", contenido: "Si no presentaste la declaración de renta cuando debías:\n⚠ Te pueden sancionar con multas.\n⚠ La sanción depende del tipo de obligación.\n⚠ Puedes corregir antes de que te notifiquen.\n⚠ Si ya te sancionaron, puedes pagar o discutir.\nRevisa si te conviene corregir o esperar." },
  { numero: 93, categoria: "Derecho Tributario Básico", titulo: "¿Te están cobrando un impuesto que no debes?", contenido: "Si crees que te están cobrando un impuesto indebidamente:\n📌 Revisa la norma que lo establece.\n📌 Verifica si aplicas al hecho gravable.\n📌 Puedes presentar reclamo ante la entidad.\n📌 Si no responden, vía judicial.\nNo pagues sin revisar si es legal." },
  { numero: 94, categoria: "Derecho Tributario Básico", titulo: "¿Qué es la prescripción tributaria?", contenido: "La DIAN tiene un plazo para cobrarte impuestos:\n⏳ Generalmente 5 años desde el vencimiento.\n⏳ Se puede interrumpir con ciertos actos.\n⏳ Después de prescribir, no te pueden cobrar.\nSi te cobran algo viejo, revisa si prescribió." },
  { numero: 95, categoria: "Derecho Tributario Básico", titulo: "¿Te llegó un mandamiento de pago de la DIAN?", contenido: "Si la DIAN te notifica un mandamiento de pago:\n🚨 Es un cobro coactivo.\n🚨 Pueden embargar tus bienes.\n🚨 Tienes poco tiempo para pagar o discutir.\n🚨 Consulta inmediatamente con un abogado tributario.\nNo ignores este documento." },

  // ===== PROPIEDAD HORIZONTAL (96-100) =====
  { numero: 96, categoria: "Propiedad Horizontal", titulo: "¿No estás de acuerdo con la administración de tu edificio?", contenido: "Si la administración no funciona bien:\n📌 Revisa el reglamento de propiedad horizontal.\n📌 Puedes convocar asamblea extraordinaria.\n📌 Puedes solicitar cambio de administrador.\n📌 Si hay irregularidades, denuncia ante la SIC.\nActúa con otros copropietarios." },
  { numero: 97, categoria: "Propiedad Horizontal", titulo: "¿Un vecino hace ruido excesivo?", contenido: "Si un vecino perturba la tranquilidad:\n📌 Revisa el reglamento interno.\n📌 Habla con la administración.\n📌 Si persiste, queja formal por escrito.\n📌 En casos graves, se puede multar o llevar a policía.\nDocumenta las molestias con fechas y horas." },
  { numero: 98, categoria: "Propiedad Horizontal", titulo: "¿Quieres hacer una remodelación en tu apartamento?", contenido: "Antes de remodelar:\n🔨 Revisa el reglamento de propiedad horizontal.\n🔨 Algunas obras requieren aprobación de la administración.\n🔨 No puedes afectar estructuras comunes.\n🔨 Si es fachada o zonas comunes, necesitas permiso.\nConsulta antes de empezar." },
  { numero: 99, categoria: "Propiedad Horizontal", titulo: "¿La administración te cobró expensas de más?", contenido: "Si detectas cobros indebidos en las expensas:\n💰 Revisa el reglamento y los acuerdos de asamblea.\n💰 Pide el desglose del cobro.\n💰 Si no corresponde, reclama por escrito.\n💰 Si no corrigen, puedes acudir a la SIC.\nGuarda recibos y comunicaciones." },
  { numero: 100, categoria: "Propiedad Horizontal", titulo: "¿Vas a vender tu apartamento? Esto debes saber", contenido: "Al vender un inmueble en propiedad horizontal:\n📄 Necesitas certificado de paz y salvo de expensas.\n📄 El comprador debe aceptar el reglamento.\n📄 Notifica a la administración el cambio de propietario.\n📄 Entrega llaves, controles y documentos.\nAsegúrate de estar al día con los pagos." },
];

async function main() {
  console.log("🚀 Iniciando seed de kits de marketing - Parte 2 (40 posts)...\n");
  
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