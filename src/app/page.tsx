"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function Home() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Fondo logo1.png al 97% */}
      <div
        className="fixed inset-0 -z-10"
        style={{
          backgroundImage: "url('/logo1.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.97,
        }}
      />

      <Navbar />

      {/* Hero */}
      <section className="pt-24 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          {/* Logo IAbogados */}
          <div className="mb-8">
            <Image
              src="/logo-iabogados.png"
              alt="IAbogados"
              width={140}
              height={140}
              className="mx-auto drop-shadow-2xl"
              style={{ objectFit: "contain" }}
              priority
            />
          </div>

          {/* Título dinámico */}
          <h2 className="titulo-dinamico mx-auto mb-6" style={{ maxWidth: "900px" }}>
            Experiencia Inteligente en el Derecho
          </h2>

          {/* Descripción */}
          <p
            className="text-lg md:text-xl mb-8 max-w-3xl mx-auto font-semibold leading-relaxed"
            style={{
              color: "#07182B",
              textShadow: "0 1px 3px rgba(255,255,255,0.9), 0 0 10px rgba(255,255,255,0.5)",
            }}
          >
            IAbogados es un entorno de trabajo jurídico profesional que integra
            investigación en fuentes oficiales de Colombia y análisis asistido
            por IA, donde cada respuesta cita su respaldo normativo fiel y real.
            Basado en la Constitución Política y sus decretos reglamentarios,
            ofrece gestión de expedientes con aislamiento total: tus casos son
            estrictamente privados y nadie más que tú puede verlos.
          </p>

          {/* Botones 3D */}
          <div className="flex items-center justify-center gap-5 flex-wrap">
            <button
              onClick={() => router.push("/register")}
              className="px-8 py-3.5 font-bold text-sm uppercase tracking-wider transition-all hover:scale-105 active:translate-y-1 cursor-pointer"
              style={{
                color: "#07182B",
                background: "linear-gradient(180deg, #FFE066 0%, #DAA520 40%, #B8860B 100%)",
                boxShadow: "0 1px 0 rgba(255,255,255,0.7) inset, 0 -2px 4px rgba(0,0,0,0.3) inset, 0 6px 0 #8B6914, 0 10px 20px rgba(218,165,32,0.5), 0 0 30px rgba(218,165,32,0.4)",
                border: "1px solid rgba(255,255,255,0.5)",
                textShadow: "0 1px 0 rgba(255,255,255,0.4)",
                borderRadius: "12px",
              }}
            >
              Comenzar ahora
            </button>
            <button
              onClick={() => alert("🎬 Demo próximamente disponible\n\nAquí se reproducirá un video mostrando:\n• Creación de expedientes\n• Asistente IA\n• Generación de documentos\n• Gestión de plantillas")}
              className="px-8 py-3.5 font-bold text-sm uppercase tracking-wider transition-all hover:scale-105 active:translate-y-1 cursor-pointer"
              style={{
                color: "#ffffff",
                background: "linear-gradient(180deg, #3A7CA5 0%, #1A3A5C 40%, #07182B 100%)",
                boxShadow: "0 1px 0 rgba(255,255,255,0.4) inset, 0 -2px 4px rgba(0,0,0,0.4) inset, 0 6px 0 #040f1c, 0 10px 20px rgba(7,24,43,0.5), 0 0 30px rgba(58,124,165,0.4)",
                border: "1px solid rgba(255,255,255,0.3)",
                textShadow: "0 1px 2px rgba(0,0,0,0.5)",
                borderRadius: "12px",
              }}
            >
              Ver demo
            </button>
          </div>
        </div>
      </section>

      {/* Piloto funcional */}
      <section className="py-20 px-6 bg-azul-profundo/90 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-serif font-bold text-oro-brillante text-center mb-12">
            Piloto funcional
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { titulo: "Derecho Administrativo", desc: "Actos administrativos, tutela, acciones populares." },
              { titulo: "Derecho Laboral", desc: "Contratos, liquidaciones, procesos ante jueces laborales." },
              { titulo: "Derecho Civil", desc: "Contratos civiles, responsabilidad, sucesiones." },
            ].map((rama) => (
              <div key={rama.titulo} className="p-6 bg-azul-marino/80 backdrop-blur rounded border border-oro-brillante/30 hover:border-oro-brillante transition-colors">
                <h4 className="text-xl font-serif font-bold text-oro-brillante mb-2">{rama.titulo}</h4>
                <p className="text-oro-suave text-sm">{rama.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center text-sm text-azul-profundo/70 border-t border-oro-suave/20 bg-white/40 backdrop-blur-sm">
        <p>© 2026 IAbogados · Colombia · <span className="text-oro-intenso font-semibold">Experiencia Inteligente en el Derecho</span></p>
      </footer>

      <style>{`
        @keyframes cambioDoradoAzul {
          0% { color: #DAA520; text-shadow: 0 2px 8px rgba(218,165,32,0.6), 0 0 20px rgba(255,224,102,0.4); }
          25% { color: #FFE066; text-shadow: 0 2px 8px rgba(255,224,102,0.6), 0 0 20px rgba(218,165,32,0.4); }
          50% { color: #1A3A5C; text-shadow: 0 2px 8px rgba(26,58,92,0.6), 0 0 20px rgba(58,124,165,0.4); }
          75% { color: #3A7CA5; text-shadow: 0 2px 8px rgba(58,124,165,0.6), 0 0 20px rgba(26,58,92,0.4); }
          100% { color: #DAA520; text-shadow: 0 2px 8px rgba(218,165,32,0.6), 0 0 20px rgba(255,224,102,0.4); }
        }
        .titulo-dinamico {
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 900;
          font-size: clamp(1.5rem, 4vw, 2.5rem);
          letter-spacing: -0.01em;
          line-height: 1.2;
          animation: cambioDoradoAzul 5s ease-in-out infinite;
          transition: color 0.3s ease;
        }
      `}</style>
    </main>
  );
}