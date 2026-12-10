"use client";

import { useState } from "react";

const fases = [
  { id: 1, nombre: "Investigación", icono: "🔍" },
  { id: 2, nombre: "Análisis", icono: "🧠" },
  { id: 3, nombre: "Redacción", icono: "✍️" },
  { id: 4, nombre: "Revisión", icono: "⚖️" },
  { id: 5, nombre: "Presentación", icono: "📊" },
];

export default function Navbar() {
  const [faseActiva, setFaseActiva] = useState(1);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-azul-profundo/95 backdrop-blur-md border-b border-oro-brillante/30">
      <div className="max-w-7xl mx-auto px-6 py-4">
        {/* Logo y marca */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">⚖️</span>
            <div>
              <h1 className="text-2xl font-serif font-bold text-oro-brillante">
                IAbogados
              </h1>
              <p className="text-xs text-oro-suave tracking-wider">
                Experiencia Inteligente en el Derecho
              </p>
            </div>
          </div>

          {/* Botones de autenticación */}
          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="px-4 py-2 text-sm text-oro-suave hover:text-oro-brillante transition-colors"
            >
              Ingresar
            </a>
            <a
              href="/register"
              className="px-4 py-2 text-sm bg-oro-brillante text-azul-profundo font-semibold rounded shadow-oro hover:bg-oro-intenso transition-colors inline-block"
            >
              Registrarse
            </a>
          </div>
        </div>

        {/* Navbar dinámico de 5 fases */}
        <div className="flex items-center justify-between gap-2">
          {fases.map((fase) => (
            <button
              key={fase.id}
              onClick={() => setFaseActiva(fase.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded transition-all duration-300 ${
                faseActiva === fase.id
                  ? "bg-oro-brillante text-azul-profundo font-semibold shadow-oro"
                  : "bg-azul-marino/50 text-oro-suave hover:bg-azul-petroleo hover:text-oro-brillante"
              }`}
            >
              <span className="text-lg">{fase.icono}</span>
              <span className="text-sm hidden sm:inline">{fase.nombre}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}