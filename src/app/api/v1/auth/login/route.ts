import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/turso";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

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

    // 🔑 Fix: convertir a string explícitamente
    const passwordHash = String(abogado.password || "");
    const passwordValid = await bcrypt.compare(password, passwordHash);

    if (!passwordValid) {
      return NextResponse.json(
        { error: "INVALID_CREDENTIALS", message: "Email o contraseña incorrectos" },
        { status: 401 }
      );
    }

    const JWT_SECRET = process.env.JWT_SECRET || "super_secreto_iabogar_2026_cambio_esto_en_produccion";

    // 🔑 Fix: convertir id a string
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
          plan_id: abogado.plan_id,
        },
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