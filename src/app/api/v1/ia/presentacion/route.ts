import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { verificarLimiteIA, incrementarContadorIA } from "@/lib/limites-ia";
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

export async function POST(req: NextRequest) {
  console.log("\n🟢 === INICIO ENDPOINT PRESENTACIÓN ===");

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

    // Obtener todas las fases
    const fasesResult = await db.execute({
      sql: "SELECT fase, datos FROM expediente_fases WHERE expediente_id = ?",
      args: [expedienteId],
    });

    const fasesData: any = {};
    for (const row of fasesResult.rows) {
      try {
        fasesData[row.fase] = JSON.parse(String(row.datos));
      } catch {
        fasesData[row.fase] = { contenido: String(row.datos) };
      }
    }

    const MODELO = await diagnosticarYObtenerModelo();

    const prompt = `Eres un abogado experto. Genera un resumen ejecutivo profesional para entregar al cliente.

## DATOS DEL EXPEDIENTE
- Número: ${expediente.numero}
- Cliente: ${expediente.cliente}
- Asunto: ${expediente.asunto}
- Juzgado: ${expediente.juzgado || "N/A"}
- Ciudad: ${expediente.ciudad || "N/A"}

## FASES COMPLETADAS
${Object.entries(fasesData)
  .map(
    ([fase, data]: [string, any]) =>
      `### ${fase.toUpperCase()}\n${data?.contenido || data?.cuerpo || data?.resumenEjecutivo || "Sin contenido"}`
  )
  .join("\n\n")}

## TAREA
Genera un resumen ejecutivo claro, profesional y en lenguaje accesible para el cliente. Incluye:
1. Estado actual del caso
2. Acciones realizadas
3. Próximos pasos recomendados
4. Recomendaciones finales

## FORMATO
Lenguaje claro, sin tecnicismos excesivos. Entre 300 y 600 palabras.`;

    console.log(`\n📊 Presentación con Claude`);
    console.log(`   Modelo: ${MODELO}`);

    const message = await anthropic.messages.create({
      model: MODELO,
      max_tokens: 2000,
      system:
        "Eres un abogado experto en derecho colombiano. Redactas resúmenes claros para clientes.",
      messages: [{ role: "user", content: prompt }],
    });

    const resumen = message.content
      .filter((block) => block.type === "text")
      .map((block) => (block as any).text)
      .join("\n");

    // ✅ INCREMENTAR CONTADOR
    await incrementarContadorIA(expediente.abogado_id);
    console.log(`📊 Contador IA incrementado para abogado ${expediente.abogado_id}`);

    console.log(`\n✅ Resumen generado: ${resumen.length} caracteres`);

    return NextResponse.json(
      {
        success: true,
        resumen,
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
    console.error("\n❌ ERROR EN ENDPOINT PRESENTACIÓN:", error.message);
    console.error("Stack:", error.stack);

    let mensajeError = error.message || "Error al generar el resumen";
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
    console.log("🔴 === FIN ENDPOINT PRESENTACIÓN ===\n");
  }
}