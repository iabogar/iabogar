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

function construirPromptRevision(
  documento: string,
  tipoDocumento: string,
  expediente: any,
  normasRelevantes: string,
  sentenciasRelevantes: string,
  terminosGlosario: string
) {
  return `Eres un abogado revisor senior en derecho colombiano. Tu tarea es revisar un documento jurídico y detectar errores, omisiones y mejoras.

## DOCUMENTO A REVISAR
Tipo: ${tipoDocumento || "No especificado"}

${documento || "Sin documento"}

## DATOS DEL EXPEDIENTE
- Número: ${expediente?.numero || "N/A"}
- Cliente: ${expediente?.cliente || "N/A"}
- Asunto: ${expediente?.asunto || "N/A"}
- Juzgado: ${expediente?.juzgado || "N/A"}
${normasRelevantes}
${sentenciasRelevantes}
${terminosGlosario}

## TAREA DE REVISIÓN
Analiza el documento y genera un informe de revisión con las siguientes secciones:

### 1. ✅ ASPECTOS CORRECTOS
Lista lo que está bien en el documento (mínimo 3 puntos).

### 2. ⚠️ ERRORES DETECTADOS
Lista errores encontrados (ortográficos, jurídicos, de forma, de fondo). Si no hay errores, indícalo.

### 3. 📋 OMISIONES IMPORTANTES
Lista elementos que faltan según el tipo de documento:
- Datos de identificación faltantes
- Normas no citadas que deberían estar (usa las normas verificadas de la base de datos)
- Jurisprudencia relevante no mencionada (usa las sentencias verificadas de la base de datos)
- Pruebas no allegadas
- Requisitos de forma no cumplidos

### 4. 🔧 SUGERENCIAS DE MEJORA
Recomendaciones concretas para mejorar el documento.

### 5. 📊 CALIFICACIÓN GENERAL
Da una calificación del 1 al 10 con justificación.

### 6. ✅ CHECKLIST DE VERIFICACIÓN
Genera un checklist de 10 items específicos para este tipo de documento que el abogado debe verificar antes de radicar.

### 7. 📖 CONSISTENCIA TERMINOLÓGICA
Verifica que los términos técnicos usados en el documento coincidan con las definiciones del glosario. Si detectas términos usados incorrectamente, señálalos y sugiere la forma correcta.

## CRITERIOS DE REVISIÓN
- Exactitud en citas de normas (usa SOLO las normas de la base de datos)
- Correcta identificación de las partes
- Claridad en los hechos
- Concreción en las pretensiones
- Completitud de las pruebas
- Cumplimiento de requisitos de forma
- Coherencia argumentativa
- Uso adecuado de jurisprudencia (usa SOLO las sentencias de la base de datos)
- **Consistencia terminológica** (usa las definiciones del glosario)

## FORMATO
Usa lenguaje claro y directo. Sé específico en cada observación. Cita el párrafo o sección del documento cuando señales un error.

## REGLA CRÍTICA
Al sugerir normas o sentencias para agregar, usa SOLO las que están en las listas verificadas. NUNCA sugieras normas o sentencias inventadas.`;
}

export async function POST(req: NextRequest) {
  console.log("\n🟢 === INICIO ENDPOINT REVISIÓN ===");

  try {
    // 🔒 VERIFICAR LÍMITE DE IA
    const limite = await verificarLimiteIA(req);
    if (!limite.puedeContinuar) {
      console.log(`⚠️ Límite IA excedido: ${limite.plan?.usados}/${limite.plan?.limite}`);
      return limite.error!;
    }
    console.log(`✅ Límite IA OK: ${limite.plan?.usados}/${limite.plan?.limite} (${limite.plan?.nombre})`);

    const body = await req.json();
    const { expedienteId, documento, tipoDocumento } = body;

    if (!expedienteId || !documento) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", message: "expedienteId y documento son requeridos" },
        { status: 400 }
      );
    }

    console.log(`📋 Expediente ID: ${expedienteId}`);
    console.log(`📄 Longitud documento: ${documento.length} caracteres`);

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

    const MODELO = await diagnosticarYObtenerModelo();

    const textoParaRAG = `${expediente.asunto || ""} ${documento}`;

    const normasRelevantes = await buscarNormasRelevantes(expediente.asunto || "", documento);
    const sentenciasRelevantes = await buscarSentenciasRelevantes(expediente.asunto || "", documento);
    const terminosGlosario = await buscarTerminosGlosario(textoParaRAG);

    console.log(`\n⚖️ Revisión con Claude`);
    console.log(`   Modelo: ${MODELO}`);
    console.log(`   RAG normas: ${normasRelevantes ? "Activo" : "Sin normas"}`);
    console.log(`   RAG sentencias: ${sentenciasRelevantes ? "Activo" : "Sin sentencias"}`);
    console.log(`   RAG glosario: ${terminosGlosario ? "Activo" : "Sin términos"}`);

    const prompt = construirPromptRevision(
      documento,
      tipoDocumento || "tutela",
      expediente,
      normasRelevantes,
      sentenciasRelevantes,
      terminosGlosario
    );

    const message = await anthropic.messages.create({
      model: MODELO,
      max_tokens: 3000,
      system: "Eres un abogado revisor senior en derecho colombiano. Detectas errores, omisiones y mejoras en documentos jurídicos con precisión. NUNCA inventes normas ni sentencias.",
      messages: [{ role: "user", content: prompt }],
    });

    const revision = message.content
      .filter((block) => block.type === "text")
      .map((block) => (block as any).text)
      .join("\n");

    await incrementarContadorIA(expediente.abogado_id);
    console.log(`📊 Contador IA incrementado para abogado ${expediente.abogado_id}`);

    console.log(`\n✅ Revisión generada: ${revision.length} caracteres`);

    return NextResponse.json(
      {
        success: true,
        revision,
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
    console.error("\n❌ ERROR EN ENDPOINT REVISIÓN:", error.message);
    console.error("Stack:", error.stack);

    let mensajeError = error.message || "Error al generar la revisión con IA";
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
    console.log("🔴 === FIN ENDPOINT REVISIÓN ===\n");
  }
}