import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import { verifyPassword, generateToken } from "@/lib/auth";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(1, "La contraseña es requerida"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = loginSchema.parse(body);

    const db = getDb();

    // Buscar abogado por email
    const result = await db.execute({
      sql: "SELECT * FROM abogados WHERE email = ?",
      args: [data.email],
    });

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "INVALID_CREDENTIALS", message: "Email o contraseña incorrectos" },
        { status: 401 }
      );
    }

    const abogado = result.rows[0];

    // Verificar contraseña
    const isValid = await verifyPassword(data.password, abogado.password);

    if (!isValid) {
      return NextResponse.json(
        { error: "INVALID_CREDENTIALS", message: "Email o contraseña incorrectos" },
        { status: 401 }
      );
    }

    // Generar token
    const token = generateToken(abogado.id, abogado.email);

    return NextResponse.json(
      {
        success: true,
        token,
        abogado: {
          id: abogado.id,
          email: abogado.email,
          nombre: abogado.nombre,
          especialidad: abogado.especialidad,
          tarjeta_profesional: abogado.tarjeta_profesional,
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
    console.error("Error en login:", error);
    return NextResponse.json(
      { error: "INTERNAL_ERROR", message: "Error al iniciar sesión" },
      { status: 500 }
    );
  }
}