import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { requireAuth } from "@/lib/middleware";
import { verificarLimiteIA, incrementarContadorIA } from "@/lib/limites-ia";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODELOS_POSIBLES = [
  "claude-sonnet-4-20250514",
  "claude-3-5-sonnet-20241022",
  "claude-3-5-haiku-20241022",
  "claude-3-opus-20240229",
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

export async function POST(req: NextRequest) {
  try {
    const auth = requireAuth(req);
    if (auth instanceof NextResponse) return auth;

    const limite = await verificarLimiteIA(req);
    if (!limite.puedeContinuar) return limite.error!;

    const body = await req.json();
    const { expedienteId } = body;

    if (!expedienteId) {
      return NextResponse.json({ error: "VALIDATION_ERROR", message: "expedienteId es requerido" }, { status: 400 });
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
      try {
        // 🔑 Fix: convertir fase a string de forma segura
        const faseKey = String(row.fase || "");
        if (faseKey) {
          fasesData[faseKey] = JSON.parse(String(row.datos || "{}"));
        }
      } catch {
        const faseKey = String(row.fase || "desconocida");
        if (faseKey) {
          fasesData[faseKey] = { contenido: String(row.datos || "") };
        }
      }
    }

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
`;

    const systemPrompt = `Eres un asistente jurídico experto en derecho colombiano. Genera un resumen ejecutivo claro y profesional para entregar al cliente, basado en la información del expediente.`;

    const mensajes: any[] = [
      {
        role: "user",
        content: `${contextoExpediente}\n\nGenera un resumen ejecutivo profesional del expediente para entregar al cliente. Incluye: estado actual, fases completadas, próximos pasos y recomendaciones.`
      }
    ];

    const MODELO = await diagnosticarYObtenerModelo();

    const message = await anthropic.messages.create({
      model: MODELO,
      max_tokens: 2000,
      system: systemPrompt,
      messages: mensajes,
    });

    const resumen = message.content
      .filter((block) => block.type === "text")
      .map((block) => (block as any).text)
      .join("\n");

    await incrementarContadorIA(auth.id);

    return NextResponse.json(
      {
        success: true,
        resumen,
        modelo: MODELO,
        limite: {
          usados: (limite.plan?.usados || 0) + 1,
          maximo: limite.plan?.limite || 10,
        },
      },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch (error: any) {
    console.error("Error en presentacion IA:", error);
    return NextResponse.json(
      { error: "IA_ERROR", message: error.message || "Error al generar el resumen" },
      { status: 500 }
    );
  }
}