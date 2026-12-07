"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("iabogar_token", data.token);
        localStorage.setItem("iabogar_abogado", JSON.stringify(data.abogado));
        router.push("/dashboard");
      } else {
        setError(data.message || "Error al iniciar sesión");
      }
    } catch (err) {
      setError("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Fondo con imagen */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/Abogado.jpg')" }}
      />
      {/* Overlay muy sutil */}
      <div className="absolute inset-0 bg-[#07182B]/20" />

      {/* Caja acrílico ultra-transparente cóncavo */}
      <div className="relative z-10 w-full max-w-md px-6">
        <div
          className="rounded-3xl p-10"
          style={{
            // 98% transparente
            background: "rgba(255, 255, 255, 0.02)",
            backdropFilter: "blur(30px)",
            WebkitBackdropFilter: "blur(30px)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            // Efecto cóncavo hacia adentro (inset shadows)
            boxShadow: `
              inset 0 2px 8px rgba(0, 0, 0, 0.4),
              inset 0 -1px 3px rgba(255, 255, 255, 0.08),
              inset 2px 0 6px rgba(0, 0, 0, 0.2),
              inset -2px 0 6px rgba(0, 0, 0, 0.2),
              0 0 0 1px rgba(255, 255, 255, 0.05)
            `,
          }}
        >
          {/* Encabezado */}
          <div className="text-center mb-8">
            <h1
              className="text-4xl font-serif font-bold mb-2"
              style={{
                background: "linear-gradient(180deg, #FFE066 0%, #DAA520 50%, #B8860B 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              IAbogar
            </h1>
            <p className="text-white/60 text-sm">Experiencia Inteligente en el Derecho</p>
          </div>

          <h2 className="text-2xl font-bold text-white mb-6 text-center">Iniciar Sesión</h2>

          {error && (
            <div
              className="px-4 py-3 rounded-xl mb-4 text-red-200 text-sm text-center"
              style={{
                background: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.25)",
              }}
            >
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-white/60 mb-2 uppercase tracking-wider">
                Email
              </label>
              {/* Input cóncavo */}
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="abogado@ejemplo.com"
                required
                className="w-full px-4 py-3 rounded-xl text-white placeholder-white/30 outline-none transition-all"
                style={{
                  background: "rgba(0, 0, 0, 0.15)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow: `
                    inset 0 2px 6px rgba(0, 0, 0, 0.5),
                    inset 0 -1px 2px rgba(255, 255, 255, 0.05)
                  `,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "rgba(218, 165, 32, 0.5)";
                  e.currentTarget.style.background = "rgba(0, 0, 0, 0.25)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                  e.currentTarget.style.background = "rgba(0, 0, 0, 0.15)";
                }}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-white/60 mb-2 uppercase tracking-wider">
                Contraseña
              </label>
              {/* Input cóncavo */}
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 rounded-xl text-white placeholder-white/30 outline-none transition-all"
                style={{
                  background: "rgba(0, 0, 0, 0.15)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow: `
                    inset 0 2px 6px rgba(0, 0, 0, 0.5),
                    inset 0 -1px 2px rgba(255, 255, 255, 0.05)
                  `,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "rgba(218, 165, 32, 0.5)";
                  e.currentTarget.style.background = "rgba(0, 0, 0, 0.25)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                  e.currentTarget.style.background = "rgba(0, 0, 0, 0.15)";
                }}
              />
            </div>

            {/* Botón 3D volumen hacia afuera */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl font-bold text-[#07182B] text-sm uppercase tracking-wider transition-all hover:scale-[1.03] active:translate-y-1 disabled:opacity-50 disabled:hover:scale-100"
              style={{
                background: "linear-gradient(180deg, #FFE066 0%, #DAA520 40%, #B8860B 100%)",
                // Volumen 3D hacia afuera
                boxShadow: `
                  0 1px 0 rgba(255, 255, 255, 0.7) inset,
                  0 -2px 4px rgba(0, 0, 0, 0.3) inset,
                  0 6px 0 #8B6914,
                  0 10px 20px rgba(218, 165, 32, 0.5),
                  0 0 30px rgba(218, 165, 32, 0.4)
                `,
                border: "1px solid rgba(255, 255, 255, 0.5)",
                textShadow: "0 1px 0 rgba(255, 255, 255, 0.4)",
              }}
            >
              {loading ? "Iniciando..." : "Iniciar Sesión"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-white/50 text-sm">
              ¿No tienes cuenta?{" "}
              <a href="/register" className="text-[#DAA520] hover:text-[#FFE066] font-semibold transition-colors">
                Regístrate aquí
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}