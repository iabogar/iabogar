import { NextRequest, NextResponse } from "next/server";
import { verifyToken, getTokenFromHeader } from "@/lib/auth";

export function requireAuth(req: NextRequest): { id: string; email: string } | NextResponse {
  const token = getTokenFromHeader(req.headers.get("authorization"));

  if (!token) {
    return NextResponse.json(
      { error: "UNAUTHORIZED", message: "No autenticado" },
      { status: 401 }
    );
  }

  const decoded = verifyToken(token);

  if (!decoded) {
    return NextResponse.json(
      { error: "INVALID_TOKEN", message: "Token inválido o expirado" },
      { status: 401 }
    );
  }

  return decoded;
}