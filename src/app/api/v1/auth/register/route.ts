import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { hashPassword, generateToken } from "@/lib/auth";
import { v4 as uuidv4 } from "uuid";
import { z } from "zod";
import { calcularTrialEnds, DIAS_TRIAL } from "@/lib/trial";

const registerSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  nombre: z.string().min(2, "El nombre es requerido"),
  especialidad: z.string().optional(),
  tarjeta_profesional: z.string().optional(),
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

    // 🆕 Calcular fecha de expiración del trial (14 días)
    const trialEnds = calcularTrialEnds();
    const periodoInicio = new Date().toISOString();

    // 🆕 Crear abogado CON TRIAL PRO AUTOMÁTICO
    // NOTA: usamos plan_id (no plan) porque así se llama la columna real
    await db.execute({
      sql: `INSERT INTO abogados (
              id, email, password, nombre, especialidad, tarjeta_profesional,
              plan_id, plan_trial, trial_ends_at,
              consultas_ia_usadas, consultas_ia_limite, creditos_disponibles,
              periodo_inicio, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        id,
        data.email,
        hashedPassword,
        data.nombre,
        data.especialidad || "",
        data.tarjeta_profesional || "",
        "PRO",              // 🆕 plan_id = PRO durante el trial
        1,                  // 🆕 plan_trial = true (SQLite usa 1/0)
        trialEnds,          // 🆕 Expira en 14 días
        0,                  // 🆕 Consultas usadas = 0
        100,                // 🆕 Límite PRO = 100 consultas
        0,                  // 🆕 Sin créditos extra aún
        periodoInicio,      // 🆕 Inicio del periodo
        periodoInicio,      // 🆕 created_at
        periodoInicio,      // 🆕 updated_at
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
          // 🆕 Información del trial
          plan_id: "PRO",
          plan_trial: true,
          trial_ends_at: trialEnds,
          dias_trial_restantes: DIAS_TRIAL,
          consultas_ia_limite: 100,
          consultas_ia_usadas: 0,
          creditos_disponibles: 0,
        },
        mensaje: `🎉 ¡Bienvenido! Tienes ${DIAS_TRIAL} días de acceso PRO gratis.`,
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