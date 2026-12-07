import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { verificarLimiteIA, incrementarContadorIA } from "@/lib/limites-ia";
import { buscarTerminosGlosario } from "@/lib/glosario-rag";
import Anthropic from "@anthropic-ai/sdk";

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
  console.log("\n🔍 Buscando modelo de Anthropic disponible...");
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY no está configurada en .env.local");
  }
  let ultimoError: any = null;
  for (const modelo of MODELOS_POSIBLES) {
    try {
      console.log(`🧪 Probando: ${modelo}`);
      await anthropic.messages.create({
        model: modelo,
        max_tokens: 10,
        messages: [{ role: "user", content: "hi" }],
      });
      console.log(`✅ Modelo vigente: ${modelo}`);
      return modelo;
    } catch (error: any) {
      ultimoError = error;
      console.log(`   ❌ Falló: ${error.status} - ${error.message?.substring(0, 80)}`);
    }
  }
  throw new Error(ultimoError?.message || "Ningún modelo de Anthropic está disponible");
}

async function buscarNormasRelevantes(asunto: string, contenido: string): Promise<string> {
  try {
    const db = getDb();
    const textoBusqueda = `${asunto} ${contenido}`.toLowerCase();
    const palabras = textoBusqueda.split(/\s+/).filter((p) => p.length > 5).slice(0, 6);

    if (palabras.length === 0) {
      console.log("\n📚 RAG normas: Sin palabras clave");
      return "";
    }

    console.log(`\n🔍 RAG normas buscando: ${palabras.join(", ")}`);

    const condiciones = palabras.map(() => "(titulo LIKE ? OR contenido LIKE ? OR materia LIKE ?)").join(" OR ");
    const args = palabras.flatMap((p) => [`%${p}%`, `%${p}%`, `%${p}%`]);

    const result = await db.execute({
      sql: `SELECT tipo, numero, anio, articulo, titulo, substr(contenido, 1, 250) as contenido_corto, materia 
            FROM normas 
            WHERE ${condiciones} 
            ORDER BY tipo, numero, CAST(articulo AS INTEGER)
            LIMIT 10`,
      args,
    });

    if (result.rows.length === 0) {
      console.log("\n📚 RAG normas: 0 normas encontradas");
      return "";
    }

    const normasTexto = result.rows
      .map((row) => `- **${row.tipo} ${row.numero} de ${row.anio}, Art. ${row.articulo}** (${row.titulo}): ${row.contenido_corto}...`)
      .join("\n\n");

    console.log(`\n📚 RAG normas: ${result.rows.length} normas encontradas`);
    return `\n## NORMAS ENCONTRADAS EN LA BASE DE DATOS (VERIFICADAS)\n${normasTexto}\n`;
  } catch (error: any) {
    console.error("❌ Error RAG normas:", error.message);
    return "";
  }
}

async function buscarSentenciasRelevantes(asunto: string, contenido: string): Promise<string> {
  try {
    const db = getDb();
    const textoBusqueda = `${asunto} ${contenido}`.toLowerCase();
    const palabras = textoBusqueda.split(/\s+/).filter((p) => p.length > 5).slice(0, 6);

    if (palabras.length === 0) {
      console.log("\n⚖️ RAG sentencias: Sin palabras clave");
      return "";
    }

    console.log(`\n🔍 RAG sentencias buscando: ${palabras.join(", ")}`);

    const condiciones = palabras.map(() => "(asunto LIKE ? OR extracto LIKE ? OR decision LIKE ? OR norma_citada LIKE ?)").join(" OR ");
    const args = palabras.flatMap((p) => [`%${p}%`, `%${p}%`, `%${p}%`, `%${p}%`]);

    const result = await db.execute({
      sql: `SELECT numero, corte, fecha, magistrado, asunto, substr(extracto, 1, 200) as extracto_corto, substr(decision, 1, 200) as decision_corta, norma_citada 
            FROM sentencias 
            WHERE ${condiciones} 
            ORDER BY fecha DESC
            LIMIT 8`,
      args,
    });

    if (result.rows.length === 0) {
      console.log("\n⚖️ RAG sentencias: 0 sentencias encontradas");
      return "";
    }

    const sentenciasTexto = result.rows
      .map((row) => `- **${row.numero}** (${row.corte}, ${row.fecha}, M.P. ${row.magistrado}): ${row.extracto_corto}... | Decisión: ${row.decision_corta}... | Norma citada: ${row.norma_citada}`)
      .join("\n\n");

    console.log(`\n⚖️ RAG sentencias: ${result.rows.length} sentencias encontradas`);
    return `\n## JURISPRUDENCIA ENCONTRADA EN LA BASE DE DATOS (VERIFICADA)\n${sentenciasTexto}\n`;
  } catch (error: any) {
    console.error("❌ Error RAG sentencias:", error.message);
    return "";
  }
}

function construirPromptRedaccion(
  tipoDocumento: string,
  titulo: string,
  cuerpo: string,
  anexos: string[],
  expediente: any,
  investigacion: any,
  analisis: any,
  normasRelevantes: string,
  sentenciasRelevantes: string,
  terminosGlosario: string
) {
  const tipoNombre: Record<string, string> = {
    tutela: "ACCIÓN DE TUTELA",
    demanda: "DEMANDA",
    poder: "PODER",
    derecho_peticion: "DERECHO DE PETICIÓN",
    recurso: "RECURSO",
  };

  const listaAnexos = anexos.length > 0
    ? anexos.map((a, i) => `${i + 1}. ${a}`).join("\n")
    : "Sin anexos";

  return `Eres un abogado experto en derecho colombiano. Redacta un documento jurídico completo y profesional.

## TIPO DE DOCUMENTO
${tipoNombre[tipoDocumento] || tipoDocumento}

## TÍTULO
${titulo || "Sin título"}

## DATOS DEL EXPEDIENTE
- Número: ${expediente?.numero || "N/A"}
- Cliente (accionante): ${expediente?.cliente || "N/A"}
- Asunto: ${expediente?.asunto || "N/A"}
- Juzgado: ${expediente?.juzgado || "N/A"}
- Ciudad: ${expediente?.ciudad || "N/A"}

## INVESTIGACIÓN (Fase 1)
${investigacion?.contenido || "Sin datos"}

## ANÁLISIS JURÍDICO (Fase 2)
${analisis?.contenido || "Sin datos"}

## ANEXOS DISPONIBLES
${listaAnexos}
${normasRelevantes}
${sentenciasRelevantes}
${terminosGlosario}

## INSTRUCCIONES
Redacta el documento completo con la estructura apropiada para el tipo de documento seleccionado. Incluye: encabezado, identificación de partes, hechos, pretensiones, fundamentos de derecho, pruebas, notificaciones y firma.

## REGLA CRÍTICA SOBRE NORMAS Y JURISPRUDENCIA
- Si hay normas en "NORMAS ENCONTRADAS EN LA BASE DE DATOS", CÍTALAS con su artículo exacto.
- Si hay sentencias en "JURISPRUDENCIA ENCONTRADA EN LA BASE DE DATOS", CÍTALAS con número, corte y fecha.
- Si NO hay normas o sentencias verificadas, deja un espacio claro con: "[NORMA/SENTENCIA POR VERIFICAR]".
- NUNCA inventes números de sentencia ni artículos que no estén en la base de datos.

## USO DEL GLOSARIO
Si en tu redacción usas términos técnicos del glosario, úsalos con precisión según las definiciones proporcionadas. Esto garantiza consistencia terminológica en todo el documento.

## FORMATO
- Lenguaje jurídico formal y preciso
- Párrafos claros y bien estructurados
- Extensión apropiada al tipo de documento

## NOTA
Si el usuario ya escribió parte del cuerpo, intégralo y mejóralo. Si no, redacta desde cero basándote en la investigación y el análisis.`;
}

export async function POST(req: NextRequest) {
  console.log("\n🟢 === INICIO ENDPOINT REDACCIÓN ===");

  try {
    // 🔒 VERIFICAR LÍMITE DE IA
    const limite = await verificarLimiteIA(req);
    if (!limite.puedeContinuar) {
      console.log(`⚠️ Límite IA excedido: ${limite.plan?.usados}/${limite.plan?.limite}`);
      return limite.error!;
    }
    console.log(`✅ Límite IA OK: ${limite.plan?.usados}/${limite.plan?.limite} (${limite.plan?.nombre})`);

    const body = await req.json();
    const { expedienteId, tipoDocumento, titulo, cuerpo, anexos } = body;

    if (!expedienteId) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", message: "expedienteId es requerido" },
        { status: 400 }
      );
    }

    const db = getDb();

    const expResult = await db.execute({
      sql: "SELECT * FROM expedientes WHERE id = ?",
      args: [expedienteId],
    });

    if (expResult.rows.length === 0) {
      return NextResponse.json(
        { error: "NOT_FOUND", message: "Expediente no encontrado" },
        { status: 404 }
      );
    }

    const expediente = expResult.rows[0] as any;
    console.log(`📁 Expediente: ${expediente.numero} - ${expediente.cliente}`);

    const fasesResult = await db.execute({
      sql: "SELECT fase, datos FROM expediente_fases WHERE expediente_id = ?",
      args: [expedienteId],
    });

    let investigacion: any = {};
    let analisis: any = {};
    for (const row of fasesResult.rows) {
      try {
        const datos = JSON.parse(String(row.datos));
        if (row.fase === "investigacion") investigacion = datos;
        if (row.fase === "analisis") analisis = datos;
      } catch {
        if (row.fase === "investigacion") investigacion = { contenido: String(row.datos) };
        if (row.fase === "analisis") analisis = { contenido: String(row.datos) };
      }
    }

    const MODELO = await diagnosticarYObtenerModelo();

    const textoParaRAG = `${expediente.asunto || ""} ${investigacion?.contenido || ""} ${analisis?.contenido || ""}`;

    const normasRelevantes = await buscarNormasRelevantes(expediente.asunto || "", `${investigacion?.contenido || ""} ${analisis?.contenido || ""}`);
    const sentenciasRelevantes = await buscarSentenciasRelevantes(expediente.asunto || "", `${investigacion?.contenido || ""} ${analisis?.contenido || ""}`);
    const terminosGlosario = await buscarTerminosGlosario(textoParaRAG);

    const prompt = construirPromptRedaccion(
      tipoDocumento || "tutela",
      titulo || "",
      cuerpo || "",
      anexos || [],
      expediente,
      investigacion,
      analisis,
      normasRelevantes,
      sentenciasRelevantes,
      terminosGlosario
    );

    console.log(`\n✍️ Redacción con Claude`);
    console.log(`   Modelo: ${MODELO}`);
    console.log(`   Tipo: ${tipoDocumento}`);
    console.log(`   RAG normas: ${normasRelevantes ? "Activo" : "Sin normas"}`);
    console.log(`   RAG sentencias: ${sentenciasRelevantes ? "Activo" : "Sin sentencias"}`);
    console.log(`   RAG glosario: ${terminosGlosario ? "Activo" : "Sin términos"}`);

    const message = await anthropic.messages.create({
      model: MODELO,
      max_tokens: 4096,
      system: "Eres un abogado experto en derecho colombiano. Redactas documentos jurídicos formales, precisos y completos. NUNCA inventes normas ni sentencias.",
      messages: [{ role: "user", content: prompt }],
    });

    const documento = message.content
      .filter((block) => block.type === "text")
      .map((block) => (block as any).text)
      .join("\n");

    await incrementarContadorIA(expediente.abogado_id);
    console.log(`📊 Contador IA incrementado para abogado ${expediente.abogado_id}`);

    console.log(`\n✅ Documento generado: ${documento.length} caracteres`);

    return NextResponse.json(
      {
        success: true,
        documento,
        modelo: MODELO,
        tokens_usados: message.usage,
        limite: {
          usados: (limite.plan?.usados || 0) + 1,
          maximo: limite.plan?.limite || 10,
        },
      },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch (error: any) {
    console.error("\n❌ ERROR EN ENDPOINT REDACCIÓN:", error.message);

    let mensajeError = error.message || "Error al generar el documento con IA";
    let status = 500;

    if (error.status === 401) {
      mensajeError = "API Key de Anthropic inválida.";
      status = 401;
    } else if (error.status === 429) {
      mensajeError = "Límite de tasa excedido.";
      status = 429;
    }

    return NextResponse.json(
      { error: "IA_ERROR", message: mensajeError },
      { status }
    );
  } finally {
    console.log("🔴 === FIN ENDPOINT REDACCIÓN ===\n");
  }
}