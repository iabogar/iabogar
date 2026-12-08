import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { requireAuth } from "@/lib/middleware";
import { verificarLimiteIA, incrementarContadorIA } from "@/lib/limites-ia";
import Anthropic from "@anthropic-ai/sdk";
import { revalidateTag } from "next/cache";
import { v4 as uuidv4 } from "uuid";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODELOS_POSIBLES = [
  "claude-sonnet-5-5",   // ✅ Tu modelo principal
  "claude-sonnet-5",     // ✅ Fallback
  "claude-opus-5-5",     // ✅ Fallback premium
  "claude-haiku-5-5",    // ✅ Fallback económico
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

async function buscarContextoJuridico(tema: string, categoria: string) {
  const db = getDb();
  const texto = `${tema} ${categoria}`.toLowerCase();
  const palabras = texto.split(/\s+/).filter((p) => p.length > 5).slice(0, 6);

  let normasTexto = "";
  let sentenciasTexto = "";
  let glosarioTexto = "";

  if (palabras.length > 0) {
    try {
      const condNormas = palabras
        .map(() => "(titulo LIKE ? OR contenido LIKE ? OR materia LIKE ?)")
        .join(" OR ");
      const argsNormas = palabras.flatMap((p) => [`%${p}%`, `%${p}%`, `%${p}%`]);
      const resNormas = await db.execute({
        sql: `SELECT tipo, numero, anio, articulo, titulo, substr(contenido, 1, 200) as corto
              FROM normas WHERE ${condNormas} ORDER BY tipo, numero LIMIT 3`,
        args: argsNormas,
      });
      if (resNormas.rows.length > 0) {
        normasTexto = resNormas.rows
          .map((r) => `- **${r.tipo} ${r.numero} de ${r.anio}, Art. ${r.articulo}**: ${r.corto}...`)
          .join("\n");
      }
    } catch (e) {
      console.error("Error RAG normas:", e);
    }

    try {
      const condSent = palabras
        .map(() => "(asunto LIKE ? OR extracto LIKE ? OR norma_citada LIKE ?)")
        .join(" OR ");
      const argsSent = palabras.flatMap((p) => [`%${p}%`, `%${p}%`, `%${p}%`]);
      const resSent = await db.execute({
        sql: `SELECT numero, corte, fecha, asunto, substr(extracto, 1, 150) as corto
              FROM sentencias WHERE ${condSent} ORDER BY fecha DESC LIMIT 2`,
        args: argsSent,
      });
      if (resSent.rows.length > 0) {
        sentenciasTexto = resSent.rows
          .map((r) => `- **${r.numero}** (${r.corte}, ${r.fecha}): ${r.corto}...`)
          .join("\n");
      }
    } catch (e) {
      console.error("Error RAG sentencias:", e);
    }

    try {
      const condGlos = palabras
        .map(() => "(termino LIKE ? OR definicion LIKE ? OR sinonimos LIKE ?)")
        .join(" OR ");
      const argsGlos = palabras.flatMap((p) => [`%${p}%`, `%${p}%`, `%${p}%`]);
      const resGlos = await db.execute({
        sql: `SELECT termino, definicion, area FROM glosario WHERE ${condGlos} LIMIT 3`,
        args: argsGlos,
      });
      if (resGlos.rows.length > 0) {
        glosarioTexto = resGlos.rows
          .map((r) => `- **${r.termino}** (${r.area}): ${r.definicion}`)
          .join("\n");
      }
    } catch (e) {
      console.error("Error RAG glosario:", e);
    }
  }

  return { normasTexto, sentenciasTexto, glosarioTexto };
}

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
      max_tokens: 1024,
      system: systemPrompt,
      messages: mensajesActuales,
    });

    const textoBloque = response.content
      .filter((block) => block.type === "text")
      .map((block) => (block as any).text)
      .join("\n");

    respuestaCompleta += textoBloque;

    if (response.stop_reason === "end_turn") break;

    if (response.stop_reason === "max_tokens") {
      console.log(`⚠️ Respuesta cortada en intento ${intentos + 1}, continuando...`);
      intentos++;
      mensajesActuales.push({ role: "assistant", content: textoBloque });
      mensajesActuales.push({
        role: "user",
        content:
          "Continúa exactamente desde donde te cortaste, sin repetir nada. Si estabas a mitad de una palabra, completa esa palabra primero.",
      });
      continue;
    }
    break;
  }

  return respuestaCompleta;
}

function extraerJSON(texto: string): { titulo: string; contenido: string } | null {
  try {
    const parsed = JSON.parse(texto.trim());
    if (parsed.titulo && parsed.contenido) return parsed;
  } catch {}

  const matchFence = texto.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (matchFence) {
    try {
      const parsed = JSON.parse(matchFence[1].trim());
      if (parsed.titulo && parsed.contenido) return parsed;
    } catch {}
  }

  const matchBraces = texto.match(/\{[\s\S]*\}/);
  if (matchBraces) {
    try {
      const parsed = JSON.parse(matchBraces[0]);
      if (parsed.titulo && parsed.contenido) return parsed;
    } catch {}
  }

  return null;
}

const CTA_MARKETING = "📲 ¿Tu caso es parecido? Escríbeme por WhatsApp: [TU NÚMERO]";
const DISCLAIMER_MARKETING = "⚖ Información general, no constituye asesoría legal.";

export async function POST(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    if (auth instanceof NextResponse) return auth;

    const limite = await verificarLimiteIA(req);
    if (!limite.puedeContinuar) return limite.error!;

    const body = await req.json();
    const { tema, categoria, tono, publico } = body;

    if (!tema || !categoria) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", message: "tema y categoria son requeridos" },
        { status: 400 }
      );
    }

    const systemPrompt = `Eres un redactor de contenido jurídico para redes sociales, experto en derecho colombiano. Tu tarea es crear UN post listo para publicar en Instagram, Facebook o LinkedIn.

FORMATO DE SALIDA (responde SOLO con JSON válido, sin markdown, sin explicaciones):
{
  "titulo": "Pregunta gancho o afirmación impactante (máximo 80 caracteres)",
  "contenido": "Cuerpo del post con 3 a 4 puntos usando emojis"
}

REGLAS DEL POST:
1. El título debe ser una pregunta directa o afirmación que genere curiosidad.
2. El contenido usa emojis al inicio de cada punto: ✅ 📌 ⚠ 💰 📅 🔎 📞 🏛 🧾 🚫 ⏳
3. Entre 3 y 4 puntos máximo.
4. Cada punto: 1 idea clara, máximo 2 líneas.
5. Cierra con un consejo práctico o advertencia.
6. NO incluyas CTA ni disclaimer: se agregan después.
7. Tono requerido: ${tono || "Cercano y humano"}
8. Público objetivo: ${publico || "Personas comunes en Colombia"}

PROHIBICIONES ABSOLUTAS:
- NO inventes normas, artículos, plazos ni cifras.
- NO inventes sentencias.
- NO garantices resultados.
- Si no estás seguro de una cifra o plazo, usa lenguaje general: "en general", "normalmente", "suele", "verifica la regla vigente".
- Basa la información SOLO en el contexto jurídico proporcionado.`;

    const { normasTexto, sentenciasTexto, glosarioTexto } =
      await buscarContextoJuridico(tema, categoria);

    const contextoJuridico = `${normasTexto ? `## NORMAS RELACIONADAS\n${normasTexto}\n\n` : ""}${
      sentenciasTexto ? `## JURISPRUDENCIA RELACIONADA\n${sentenciasTexto}\n\n` : ""
    }${glosarioTexto ? `## TÉRMINOS JURÍDICOS\n${glosarioTexto}\n\n` : ""}`;

    const mensajeUsuario = `${contextoJuridico}## SOLICITUD DEL ABOGADO
- Tema del post: ${tema}
- Área del derecho: ${categoria}
- Tono: ${tono || "Cercano y humano"}
- Público: ${publico || "Personas comunes en Colombia"}

Genera el post AHORA. Responde ÚNICAMENTE con el JSON.`;

    const mensajes = [{ role: "user", content: mensajeUsuario }];

    const MODELO = await diagnosticarYObtenerModelo();
    const respuesta = await generarRespuestaCompleta(MODELO, systemPrompt, mensajes);

    const post = extraerJSON(respuesta);

    if (!post) {
      console.error("⚠️ No se pudo parsear el JSON. Respuesta cruda:", respuesta);
      return NextResponse.json(
        {
          error: "PARSING_ERROR",
          message: "La IA no generó el formato esperado. Intenta de nuevo con un tema más específico.",
        },
        { status: 500 }
      );
    }

    if (post.titulo.length > 150 || post.contenido.length > 1500) {
      return NextResponse.json(
        {
          error: "INVALID_POST",
          message: "El post generado es demasiado largo. Intenta con un tema más específico.",
        },
        { status: 500 }
      );
    }

    // 🆕 GUARDAR EL POST EN LA BASE DE DATOS como etiqueta del área del derecho
    const db = getDb();

    // Calcular el siguiente número (después del máximo actual)
    const maxRes = await db.execute({
      sql: "SELECT COALESCE(MAX(numero), 0) as maxNum FROM kits_marketing",
      args: [],
    });
    const siguienteNumero = Number(maxRes.rows[0]?.maxNum || 0) + 1;

    const nuevoId = `ia-${uuidv4()}`;

    await db.execute({
      sql: `INSERT INTO kits_marketing
            (id, numero, categoria, titulo, contenido, cta, disclaimer, activo, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?)`,
      args: [
        nuevoId,
        siguienteNumero,
        categoria,
        post.titulo,
        post.contenido,
        CTA_MARKETING,
        DISCLAIMER_MARKETING,
        new Date().toISOString(),
      ],
    });

    // 🆕 Invalidar el cache para que el post aparezca en el grid al recargar
    // revalidateTag("kits-marketing"); // Cache se revalida solo cada hora con unstable_cache

    await incrementarContadorIA(auth.id);

    return NextResponse.json(
      {
        success: true,
        post: {
          id: nuevoId,
          numero: siguienteNumero,
          categoria,
          titulo: post.titulo,
          contenido: post.contenido,
          cta: CTA_MARKETING,
          disclaimer: DISCLAIMER_MARKETING,
        },
        modelo: MODELO,
        limite: {
          usados: (limite.plan?.usados || 0) + 1,
          maximo: limite.plan?.limite || 10,
        },
      },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch (error: any) {
    console.error("Error generando post de marketing:", error);
    return NextResponse.json(
      { error: "IA_ERROR", message: error.message || "Error al generar el post" },
      { status: 500 }
    );
  }
}