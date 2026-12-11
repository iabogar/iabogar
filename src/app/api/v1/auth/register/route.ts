import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { hashPassword, generateToken } from "@/lib/auth";
import { v4 as uuidv4 } from "uuid";
import { z } from "zod";

const registerSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  nombre: z.string().min(2, "El nombre es requerido"),
  especialidad: z.string().optional(),
  tarjeta_profesional: z.string().optional(),
  codigo_beta: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = registerSchema.parse(body);

    const db = getDb();

    // Verificar si el email ya existe
    const existing = await db.execute({
      sql: "SELECT id FROM abogados WHERE email = ?",
      args: [data.email],
    });

    if (existing.rows.length > 0) {
      return NextResponse.json(
        { error: "EMAIL_EXISTS", message: "Este email ya está registrado" },
        { status: 409 }
      );
    }

    // Hash de contraseña
    const hashedPassword = await hashPassword(data.password);
    const id = uuidv4();
    const periodoInicio = new Date().toISOString();

    // 🆕 Valores por defecto: FREE (sin trial)
    let planId = "FREE";
    let planTrial = 0;
    let trialEnds = null;
    let consultasIaLimite = 5; // FREE = 5 consultas/mes
    let creditosDisponibles = 0;
    let betaCode = null;
    let betaExpiresAt = null;
    let mensajeBienvenida = "🎉 ¡Bienvenido a IAbogados! Tienes 5 consultas IA/mes gratis.";

    // 🆕 Si viene con código beta, aplicar sus beneficios
    if (data.codigo_beta && data.codigo_beta.trim().length > 0) {
      const codigoResult = await db.execute({
        sql: "SELECT * FROM codigos_beta WHERE codigo = ?",
        args: [data.codigo_beta.trim()],
      });

      if (codigoResult.rows.length > 0) {
        const codigo = codigoResult.rows[0] as any;

        if (codigo.usos_actuales < codigo.usos_maximos) {
          // Código válido, aplicar beneficios
          const betaExpires = new Date();
          betaExpires.setDate(betaExpires.getDate() + codigo.dias_acceso);

          planId = "PRO";
          planTrial = 1;
          trialEnds = betaExpires.toISOString();
          consultasIaLimite = codigo.dias_acceso >= 180 ? 500 : 200;
          creditosDisponibles = codigo.dias_acceso >= 180 ? 200 : 100;
          betaCode = data.codigo_beta.trim();
          betaExpiresAt = betaExpires.toISOString();

          // Marcar código como usado
          await db.execute({
            sql: "UPDATE codigos_beta SET usos_actuales = usos_actuales + 1 WHERE codigo = ?",
            args: [data.codigo_beta.trim()],
          });

          mensajeBienvenida = `🎟️ ¡Código canjeado! Tienes ${codigo.dias_acceso} días de acceso PRO con ${consultasIaLimite} consultas IA/mes.`;
        } else {
          mensajeBienvenida = "⚠️ Este código ya fue usado. Tienes 5 consultas IA/mes gratis.";
        }
      } else {
        mensajeBienvenida = "⚠️ Código no válido. Tienes 5 consultas IA/mes gratis.";
      }
    }

    // Crear abogado
    await db.execute({
      sql: `INSERT INTO abogados (
              id, email, password, nombre, especialidad, tarjeta_profesional,
              plan_id, plan_trial, trial_ends_at,
              consultas_ia_usadas, consultas_ia_limite, creditos_disponibles,
              periodo_inicio, beta_code, beta_expires_at,
              created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        id,
        data.email,
        hashedPassword,
        data.nombre,
        data.especialidad || "",
        data.tarjeta_profesional || "",
        planId,
        planTrial,
        trialEnds,
        0,
        consultasIaLimite,
        creditosDisponibles,
        periodoInicio,
        betaCode,
        betaExpiresAt,
        periodoInicio,
        periodoInicio,
      ],
    });

    // Generar token
    const token = generateToken(id, data.email);

    return NextResponse.json(
      {
        success: true,
        token,
        abogado: {
          id,
          email: data.email,
          nombre: data.nombre,
          especialidad: data.especialidad,
          tarjeta_profesional: data.tarjeta_profesional,
          plan_id: planId,
          plan_trial: planTrial === 1,
          trial_ends_at: trialEnds,
          dias_trial_restantes: trialEnds ? Math.ceil((new Date(trialEnds).getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : 0,
          consultas_ia_limite: consultasIaLimite,
          consultas_ia_usadas: 0,
          creditos_disponibles: creditosDisponibles,
          beta_code: betaCode,
        },
        mensaje: mensajeBienvenida,
      },
      {
        headers: { "Content-Type": "application/json; charset=utf-8" },
      }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "VALIDATION_ERROR", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Error en registro:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Error al registrar" },
      { status: 500 }
    );
  }
}