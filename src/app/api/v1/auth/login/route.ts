import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { tieneTrialActivo, diasRestantesTrial, obtenerPlanEfectivo, obtenerLimiteIA, trialVencido } from "@/lib/trial";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", message: "Email y contraseña son requeridos" },
        { status: 400 }
      );
    }

    const db = getDb();

    const result = await db.execute({
      sql: "SELECT * FROM abogados WHERE email = ?",
      args: [email],
    });

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "INVALID_CREDENTIALS", message: "Email o contraseña incorrectos" },
        { status: 401 }
      );
    }

    const abogado = result.rows[0] as any;

    // Verificar contraseña
    const passwordHash = String(abogado.password || "");
    const passwordValid = await bcrypt.compare(password, passwordHash);

    if (!passwordValid) {
      return NextResponse.json(
        { error: "INVALID_CREDENTIALS", message: "Email o contraseña incorrectos" },
        { status: 401 }
      );
    }

    // 🆕 Verificar si el trial o código beta venció
    const trialActivo = tieneTrialActivo(abogado);
    const diasRestantes = diasRestantesTrial(abogado);
    const planEfectivo = obtenerPlanEfectivo(abogado);
    const limiteIA = obtenerLimiteIA(abogado);

    // Si el trial/código venció, bajar a FREE
    if (trialVencido(abogado)) {
      await db.execute({
        sql: "UPDATE abogados SET plan_id = 'FREE', plan_trial = 0 WHERE id = ?",
        args: [abogado.id],
      });
    }

    const JWT_SECRET = process.env.JWT_SECRET || "super_secreto_iabogar_2026_cambio_esto_en_produccion";

    const token = jwt.sign(
      { id: String(abogado.id), email: abogado.email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    return NextResponse.json(
      {
        success: true,
        token,
        abogado: {
          id: abogado.id,
          nombre: abogado.nombre,
          email: abogado.email,
          // Plan y trial
          plan_id: planEfectivo,
          plan_trial: trialActivo,
          dias_trial_restantes: diasRestantes,
          trial_ends_at: abogado.trial_ends_at || null,
          beta_code: abogado.beta_code || null,
          beta_expires_at: abogado.beta_expires_at || null,
          // Límites de IA
          consultas_ia_limite: limiteIA,
          consultas_ia_usadas: abogado.consultas_ia_usadas ?? 0,
          consultas_ia_disponibles: Math.max(0, limiteIA - (abogado.consultas_ia_usadas ?? 0)),
          creditos_disponibles: abogado.creditos_disponibles ?? 0,
          // Datos adicionales
          especialidad: abogado.especialidad,
          tarjeta_profesional: abogado.tarjeta_profesional,
        },
        // 🆕 Flag para el frontend: ¿debe mostrar modal de upgrade?
        requiere_upgrade: !trialActivo && planEfectivo === "FREE",
      },
      { headers: { "Content-Type": "application/json; charset=utf-8" } }
    );
  } catch (error: any) {
    console.error("Error en login:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: error.message },
      { status: 500 }
    );
  }
}