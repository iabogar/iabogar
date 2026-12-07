import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { requireAuth } from "@/lib/middleware";
import { verificarLimiteIA, incrementarContadorIA } from "@/lib/limites-ia";
import Anthropic from "@anthropic-ai/sdk";
import { v4 as uuidv4 } from "uuid";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODELOS_POSIBLES = [
  "claude-sonnet-5-5",
  "claude-haiku-5-5",
  "claude-opus-5-5",
  "claude-fable-5-2",
];

async function diagnosticarYObtenerModelo(): Promise<string> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY no está configurada");
  }
  let ultimoError: any = null;
  for (const modelo of MODELOS_POSIBLES) {
    try {
      await anthropic.messages.create({
        model: modelo,
        max_tokens: 10,
        messages: [{ role: "user", content: "hi" }],
      });
      return modelo;
    } catch (error: any) {
      ultimoError = error;
    }
  }
  throw new Error(ultimoError?.message || "Ningún modelo disponible");
}

async function buscarContextoRAG(asunto: string, contenido: string) {
  const db = getDb();
  const texto = `${asunto} ${contenido}`.toLowerCase();
  const palabras = texto.split(/\s+/).filter((p) => p.length > 5).slice(0, 6);

  let normasTexto = "";
  let sentenciasTexto = "";
  let glosarioTexto = "";

  if (palabras.length > 0) {
    try {
      const condNormas = palabras.map(() => "(titulo LIKE ? OR contenido LIKE ? OR materia LIKE ?)").join(" OR ");
      const argsNormas = palabras.flatMap((p) => [`%${p}%`, `%${p}%`, `%${p}%`]);
      const resNormas = await db.execute({
        sql: `SELECT tipo, numero, anio, articulo, titulo, substr(contenido, 1, 200) as corto
              FROM normas WHERE ${condNormas} ORDER BY tipo, numero LIMIT 5`,
        args: argsNormas,
      });
      if (resNormas.rows.length > 0) {
        normasTexto = resNormas.rows
          .map((r) => `- **${r.tipo} ${r.numero} de ${r.anio}, Art. ${r.articulo}**: ${r.corto}...`)
          .join("\n");
      }
    } catch (e) { console.error("Error RAG normas:", e); }

    try {
      const condSent = palabras.map(() => "(asunto LIKE ? OR extracto LIKE ? OR norma_citada LIKE ?)").join(" OR ");
      const argsSent = palabras.flatMap((p) => [`%${p}%`, `%${p}%`, `%${p}%`]);
      const resSent = await db.execute({
        sql: `SELECT numero, corte, fecha, asunto, substr(extracto, 1, 150) as corto
              FROM sentencias WHERE ${condSent} ORDER BY fecha DESC LIMIT 3`,
        args: argsSent,
      });
      if (resSent.rows.length > 0) {
        sentenciasTexto = resSent.rows
          .map((r) => `- **${r.numero}** (${r.corte}, ${r.fecha}): ${r.corto}...`)
          .join("\n");
      }
    } catch (e) { console.error("Error RAG sentencias:", e); }

    try {
      const condGlos = palabras.map(() => "(termino LIKE ? OR definicion LIKE ? OR sinonimos LIKE ?)").join(" OR ");
      const argsGlos = palabras.flatMap((p) => [`%${p}%`, `%${p}%`]);
      const resGlos = await db.execute({
        sql: `SELECT termino, definicion, area FROM glosario WHERE ${condGlos} LIMIT 5`,
        args: argsGlos,
      });
      if (resGlos.rows.length > 0) {
        glosarioTexto = resGlos.rows
          .map((r) => `- **${r.termino}** (${r.area}): ${r.definicion}`)
          .join("\n");
      }
    } catch (e) { console.error("Error RAG glosario:", e); }
  }

  return { normasTexto, sentenciasTexto, glosarioTexto };
}

// 🔑 FUNCIÓN CLAVE: Generar respuesta con continuación automática
async function generarRespuestaCompleta(
  model: string,
  systemPrompt: string,
  mensajes: any[],
  maxIntentos = 3
): Promise<string> {
  let respuestaCompleta = "";
  let mensajesActuales = [...mensajes];
  let intentos = 0;

  while (intentos < maxIntentos) {
    const response = await anthropic.messages.create({
      model,
      max_tokens: 4096,
      system: systemPrompt,
      messages: mensajesActuales,
    });

    // Extraer texto de la respuesta
    const textoBloque = response.content
      .filter((block) => block.type === "text")
      .map((block) => (block as any).text)
      .join("\n");

    respuestaCompleta += textoBloque;

    // 🔑 Verificar si se cortó (stop_reason === "max_tokens")
    if (response.stop_reason === "end_turn") {
      // La respuesta está completa
      break;
    }

    if (response.stop_reason === "max_tokens") {
      console.log(`⚠️ Respuesta cortada en intento ${intentos + 1}, continuando...`);
      intentos++;

      // Agregar la respuesta parcial al historial y pedir continuación
      mensajesActuales.push({
        role: "assistant",
        content: textoBloque,
      });
      mensajesActuales.push({
        role: "user",
        content: "Continúa exactamente desde donde te cortaste, sin repetir nada. Si estabas a mitad de una palabra, completa esa palabra primero.",
      });
      continue;
    }

    // Otros casos: detener
    break;
  }

  return respuestaCompleta;
}

export async function POST(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    if (auth instanceof NextResponse) return auth;

    const limite = await verificarLimiteIA(req);
    if (!limite.puedeContinuar) return limite.error!;

    const body = await req.json();
    const { expedienteId, pregunta, historial } = body;

    if (!expedienteId || !pregunta) {
      return NextResponse.json({ error: "VALIDATION_ERROR", message: "expedienteId y pregunta son requeridos" }, { status: 400 });
    }

    const db = getDb();

    const expResult = await db.execute({
      sql: "SELECT * FROM expedientes WHERE id = ? AND abogado_id = ?",
      args: [expedienteId, auth.id],
    });

    if (expResult.rows.length === 0) {
      return NextResponse.json({ error: "NOT_FOUND", message: "Expediente no encontrado" }, { status: 404 });
    }

    const expediente = expResult.rows[0] as any;

    const fasesResult = await db.execute({
      sql: "SELECT fase, datos FROM expediente_fases WHERE expediente_id = ?",
      args: [expedienteId],
    });

    const fasesData: any = {};
    for (const row of fasesResult.rows) {
      try { fasesData[row.fase] = JSON.parse(String(row.datos)); }
      catch { fasesData[row.fase] = { contenido: String(row.datos) }; }
    }

    const textoBusqueda = `${expediente.asunto || ""} ${pregunta} ${Object.values(fasesData).map((d: any) => d?.contenido || "").join(" ")}`;
    const { normasTexto, sentenciasTexto, glosarioTexto } = await buscarContextoRAG(expediente.asunto || "", textoBusqueda);

    const contextoExpediente = `
## DATOS DEL EXPEDIENTE
- Número: ${expediente.numero}
- Cliente: ${expediente.cliente}
- Asunto: ${expediente.asunto}
- Juzgado: ${expediente.juzgado || "N/A"}
- Ciudad: ${expediente.ciudad || "N/A"}

## FASES COMPLETADAS
${Object.entries(fasesData).map(([fase, data]: [string, any]) =>
  `### ${fase.toUpperCase()}\n${data?.contenido || data?.cuerpo || data?.resumenEjecutivo || "Sin contenido"}`
).join("\n\n")}

${normasTexto ? `## NORMAS RELACIONADAS\n${normasTexto}\n` : ""}
${sentenciasTexto ? `## JURISPRUDENCIA RELACIONADA\n${sentenciasTexto}\n` : ""}
${glosarioTexto ? `## TÉRMINOS JURÍDICOS\n${glosarioTexto}\n` : ""}
`;

    const systemPrompt = `Eres un asistente jurídico experto en derecho colombiano. Ayudas a abogados con preguntas sobre sus expedientes.

REGLAS:
1. Usa SOLO la información del contexto proporcionado (expediente, normas, sentencias, glosario).
2. Si no encuentras la respuesta en el contexto, dilo claramente: "No encontré información específica sobre esto en el expediente o la base de datos."
3. Cita las normas con su artículo exacto cuando las uses.
4. Cita las sentencias con número, corte y fecha.
5. Sé conciso pero completo.
6. Si la pregunta es sobre un término jurídico, usa las definiciones del glosario.
7. NUNCA inventes normas, sentencias o información que no esté en el contexto.`;

    const mensajes: any[] = [];

    if (historial && Array.isArray(historial) && historial.length > 0) {
      const historialReciente = historial.slice(-6);
      for (const msg of historialReciente) {
        mensajes.push({
          role: msg.rol === "user" ? "user" : "assistant",
          content: msg.contenido
        });
      }
    }

    const mensajeActual = `${contextoExpediente}\n\n## PREGUNTA DEL ABOGADO\n${pregunta}`;
    mensajes.push({
      role: "user",
      content: mensajeActual
    });

    const MODELO = await diagnosticarYObtenerModelo();

    // 🔑 Usar la función con continuación automática
    const respuesta = await generarRespuestaCompleta(MODELO, systemPrompt, mensajes);

    console.log(`\n💬 Chat IA - Respuesta completa: ${respuesta.length} caracteres`);

    // Guardar mensaje del usuario
    await db.execute({
      sql: `INSERT INTO chat_mensajes (id, expediente_id, abogado_id, rol, contenido) VALUES (?, ?, ?, 'user', ?)`,
      args: [uuidv4(), expedienteId, auth.id, pregunta],
    });

    // Guardar respuesta de la IA
    await db.execute({
      sql: `INSERT INTO chat_mensajes (id, expediente_id, abogado_id, rol, contenido) VALUES (?, ?, ?, 'assistant', ?)`,
      args: [uuidv4(), expedienteId, auth.id, respuesta],
    });

    await incrementarContadorIA(auth.id);

    return NextResponse.json(
      {
        success: true,
        respuesta,
        modelo: MODELO,
        limite: {
          usados: (limite.plan?.usados || 0) + 1,
          maximo: limite.plan?.limite || 10,
        },
      },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch (error: any) {
    console.error("Error en chat IA:", error);
    return NextResponse.json(
      { error: "IA_ERROR", message: error.message || "Error al procesar la pregunta" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    if (auth instanceof NextResponse) return auth;

    const { searchParams } = new URL(req.url);
    const expedienteId = searchParams.get("expedienteId");

    if (!expedienteId) {
      return NextResponse.json({ error: "VALIDATION_ERROR", message: "expedienteId es requerido" }, { status: 400 });
    }

    const db = getDb();
    const result = await db.execute({
      sql: `SELECT id, rol, contenido, created_at 
            FROM chat_mensajes 
            WHERE expediente_id = ? AND abogado_id = ?
            ORDER BY created_at ASC`,
      args: [expedienteId, auth.id],
    });

    return NextResponse.json(
      { success: true, mensajes: result.rows },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch (error: any) {
    console.error("Error obteniendo historial:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Error al obtener historial" },
      { status: 500 }
    );
  }
}