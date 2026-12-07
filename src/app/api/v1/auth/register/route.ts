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

    // Crear abogado
    await db.execute({
      sql: `INSERT INTO abogados (id, email, password, nombre, especialidad, tarjeta_profesional)
            VALUES (?, ?, ?, ?, ?, ?)`,
      args: [id, data.email, hashedPassword, data.nombre, data.especialidad || "", data.tarjeta_profesional || ""],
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
        },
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