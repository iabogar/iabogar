import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { verificarLimiteIA, incrementarContadorIA } from "@/lib/limites-ia";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Modelos de Anthropic en orden de preferencia
const MODELOS_POSIBLES = [
  "claude-sonnet-5-5",
  "claude-haiku-5-5",
  "claude-opus-5-5",
  "claude-fable-5-2",
];

// ========== Detectar modelo vigente automáticamente ==========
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

// ========== RAG: Buscar normas relevantes ==========
async function buscarNormasRelevantes(asunto: string, contenido: string): Promise<string> {
  try {
    const db = getDb();
    const textoBusqueda = `${asunto} ${contenido}`.toLowerCase();

    const palabras = textoBusqueda
      .split(/\s+/)
      .filter((p) => p.length > 5)
      .slice(0, 6);

    if (palabras.length === 0) {
      console.log("\n📚 RAG normas: Sin palabras clave");
      return "";
    }

    console.log(`\n🔍 RAG normas buscando: ${palabras.join(", ")}`);

    const condiciones = palabras
      .map(() => "(titulo LIKE ? OR contenido LIKE ? OR materia LIKE ?)")
      .join(" OR ");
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
      .map(
        (row) =>
          `- **${row.tipo} ${row.numero} de ${row.anio}, Art. ${row.articulo}** (${row.titulo}): ${row.contenido_corto}...`
      )
      .join("\n\n");

    console.log(`\n📚 RAG normas: ${result.rows.length} normas encontradas`);
    return `\n## NORMAS ENCONTRADAS EN LA BASE DE DATOS (VERIFICADAS)\n${normasTexto}\n`;
  } catch (error: any) {
    console.error("❌ Error RAG normas:", error.message);
    return "";
  }
}

// ========== RAG: Buscar sentencias relevantes ==========
async function buscarSentenciasRelevantes(asunto: string, contenido: string): Promise<string> {
  try {
    const db = getDb();
    const textoBusqueda = `${asunto} ${contenido}`.toLowerCase();

    const palabras = textoBusqueda
      .split(/\s+/)
      .filter((p) => p.length > 5)
      .slice(0, 6);

    if (palabras.length === 0) {
      console.log("\n⚖️ RAG sentencias: Sin palabras clave");
      return "";
    }

    console.log(`\n🔍 RAG sentencias buscando: ${palabras.join(", ")}`);

    const condiciones = palabras
      .map(() => "(asunto LIKE ? OR extracto LIKE ? OR decision LIKE ? OR norma_citada LIKE ?)")
      .join(" OR ");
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
      .map(
        (row) =>
          `- **${row.numero}** (${row.corte}, ${row.fecha}, M.P. ${row.magistrado}): ${row.extracto_corto}... | Decisión: ${row.decision_corta}... | Norma citada: ${row.norma_citada}`
      )
      .join("\n\n");

    console.log(`\n⚖️ RAG sentencias: ${result.rows.length} sentencias encontradas`);
    return `\n## JURISPRUDENCIA ENCONTRADA EN LA BASE DE DATOS (VERIFICADA)\n${sentenciasTexto}\n`;
  } catch (error: any) {
    console.error("❌ Error RAG sentencias:", error.message);
    return "";
  }
}

// ========== Construir prompt con RAG ==========
function construirPrompt(
  datosInvestigacion: any,
  expediente: any,
  normasRelevantes: string,
  sentenciasRelevantes: string
) {
  return `Eres un abogado experto en derecho colombiano con más de 20 años de experiencia en litigio constitucional.

## CONTEXTO DEL EXPEDIENTE
- Número: ${expediente?.numero || "N/A"}
- Cliente: ${expediente?.cliente || "N/A"}
- Asunto: ${expediente?.asunto || "N/A"}
- Juzgado: ${expediente?.juzgado || "N/A"}
- Ciudad: ${expediente?.ciudad || "N/A"}

## DATOS DE LA FASE DE INVESTIGACIÓN
${datosInvestigacion?.contenido || "Sin datos de investigación"}
${normasRelevantes}
${sentenciasRelevantes}

## TAREA
Genera un análisis jurídico estructurado y profesional que incluya:

### 1. ANÁLISIS DE PROCEDIBILIDAD
Evalúa: legitimidad en la causa, legitimidad por la materia, inmediatez, subsidiariedad, vigencia del derecho.

### 2. NORMAS APLICABLES
**IMPORTANTE:**
- Usa SOLO las normas listadas en "NORMAS ENCONTRADAS EN LA BASE DE DATOS (VERIFICADAS)".
- Si necesitas citar otras normas, indícalo pero márcalas claramente como **[NO VERIFICADA]**.
- Cita las normas con su número de artículo exacto.

### 3. JURISPRUDENCIA APLICABLE
**IMPORTANTE:**
- Usa SOLO las sentencias listadas en "JURISPRUDENCIA ENCONTRADA EN LA BASE DE DATOS (VERIFICADA)".
- Si necesitas citar otras sentencias, indícalo pero márcalas claramente como **[NO VERIFICADA]**.
- Cita el número exacto de la sentencia, la corte y la fecha.

### 4. ANÁLISIS DE FONDO
Derecho vulnerado, argumentos a favor, argumentos de la contraparte, fortalezas y debilidades.

### 5. PRETENSIONES RECOMENDADAS
Pretensiones claras, específicas y concretas.

### 6. PRUEBAS RECOMENDADAS
Lista de pruebas necesarias.

### 7. RIESGOS Y RECOMENDACIONES
Riesgos procesales y recomendaciones estratégicas.

## FORMATO
Lenguaje jurídico profesional. Estructura con títulos y subtítulos.
**REGLA CRÍTICA:** NUNCA inventes normas ni sentencias que no estén en las listas verificadas. Si no están verificadas, márcalas como [NO VERIFICADA].

## EXTENSIÓN
Entre 800 y 1500 palabras.`;
}

// ========== Endpoint POST ==========
export async function POST(req: NextRequest) {
  console.log("\n🟢 === INICIO ENDPOINT ANÁLISIS ===");

  try {
    // 🔒 VERIFICAR LÍMITE DE IA PRIMERO
    const limite = await verificarLimiteIA(req);
    if (!limite.puedeContinuar) {
      console.log(`⚠️ Límite IA excedido: ${limite.plan?.usados}/${limite.plan?.limite}`);
      return limite.error!;
    }
    console.log(
      `✅ Límite IA OK: ${limite.plan?.usados}/${limite.plan?.limite} (${limite.plan?.nombre})`
    );

    const body = await req.json();
    const { expedienteId } = body;

    if (!expedienteId) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", message: "expedienteId es requerido" },
        { status: 400 }
      );
    }

    console.log(`📋 Expediente ID: ${expedienteId}`);

    const db = getDb();

    // 1. Obtener expediente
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

    // 2. Obtener datos de investigación
    const invResult = await db.execute({
      sql: "SELECT datos FROM expediente_fases WHERE expediente_id = ? AND fase = 'investigacion'",
      args: [expedienteId],
    });

    let datosInvestigacion: any = {};
    if (invResult.rows.length > 0) {
      try {
        datosInvestigacion = JSON.parse(String(invResult.rows[0].datos));
      } catch {
        datosInvestigacion = { contenido: String(invResult.rows[0].datos) };
      }
    }

    // 3. Detectar modelo
    const MODELO = await diagnosticarYObtenerModelo();

    // 4. RAG: Buscar normas y sentencias
    const normasRelevantes = await buscarNormasRelevantes(
      expediente.asunto || "",
      datosInvestigacion?.contenido || ""
    );

    const sentenciasRelevantes = await buscarSentenciasRelevantes(
      expediente.asunto || "",
      datosInvestigacion?.contenido || ""
    );

    console.log(`\n🧠 Análisis con Claude`);
    console.log(`   Modelo: ${MODELO}`);
    console.log(`   RAG normas: ${normasRelevantes ? "Activo" : "Sin normas"}`);
    console.log(`   RAG sentencias: ${sentenciasRelevantes ? "Activo" : "Sin sentencias"}`);

    // 5. Construir prompt
    const prompt = construirPrompt(
      datosInvestigacion,
      expediente,
      normasRelevantes,
      sentenciasRelevantes
    );

    // 6. Llamar a Claude
    const message = await anthropic.messages.create({
      model: MODELO,
      max_tokens: 4096,
      system:
        "Eres un abogado experto en derecho colombiano. NUNCA inventes normas ni sentencias.",
      messages: [{ role: "user", content: prompt }],
    });

    const analisisIA = message.content
      .filter((block) => block.type === "text")
      .map((block) => (block as any).text)
      .join("\n");

    // 7. ✅ INCREMENTAR CONTADOR DESPUÉS DE USAR IA
    await incrementarContadorIA(expediente.abogado_id);
    console.log(`📊 Contador IA incrementado para abogado ${expediente.abogado_id}`);

    console.log(`\n✅ Análisis generado: ${analisisIA.length} caracteres`);

    return NextResponse.json(
      {
        success: true,
        analisis: analisisIA,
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
    console.error("\n❌ ERROR EN ENDPOINT ANÁLISIS:", error.message);
    console.error("Stack:", error.stack);

    let mensajeError = error.message || "Error al generar el análisis con IA";
    let status = 500;

    if (error.status === 401) {
      mensajeError = "API Key de Anthropic inválida.";
      status = 401;
    } else if (error.status === 429) {
      mensajeError = "Límite de tasa excedido. Espera unos segundos.";
      status = 429;
    }

    return NextResponse.json(
      { error: "IA_ERROR", message: mensajeError },
      { status }
    );
  } finally {
    console.log("🔴 === FIN ENDPOINT ANÁLISIS ===\n");
  }
}