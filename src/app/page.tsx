import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-azul-profundo mb-6">
            El derecho, <span className="text-oro-brillante">inteligente</span>
          </h2>
          <p className="text-xl text-juridico mb-8 max-w-3xl mx-auto">
            IAbogados es un entorno de trabajo jurídico profesional. Investigación
            con fuentes oficiales colombianas, análisis asistido por IA con
            protocolo de cero alucinaciones, y gestión de expedientes con
            aislamiento multi-tenant.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="px-8 py-3 bg-oro-brillante text-azul-profundo font-semibold rounded shadow-oro hover:bg-oro-intenso transition-colors">
              Comenzar ahora
            </button>
            <button className="px-8 py-3 border-2 border-oro-brillante text-oro-intenso font-semibold rounded hover:bg-oro-brillante hover:text-azul-profundo transition-colors">
              Ver demo
            </button>
          </div>
        </div>
      </section>

      {/* Piloto funcional */}
      <section className="py-20 px-6 bg-azul-profundo">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-serif font-bold text-oro-brillante text-center mb-12">
            Piloto funcional
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                titulo: "Derecho Administrativo",
                desc: "Actos administrativos, tutela, acciones populares.",
              },
              {
                titulo: "Derecho Laboral",
                desc: "Contratos, liquidaciones, procesos ante jueces laborales.",
              },
              {
                titulo: "Derecho Civil",
                desc: "Contratos civiles, responsabilidad, sucesiones.",
              },
            ].map((rama) => (
              <div
                key={rama.titulo}
                className="p-6 bg-azul-marino rounded border border-oro-brillante/30 hover:border-oro-brillante transition-colors"
              >
                <h4 className="text-xl font-serif font-bold text-oro-brillante mb-2">
                  {rama.titulo}
                </h4>
                <p className="text-oro-suave text-sm">{rama.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 text-center text-sm text-juridico border-t border-oro-suave/20">
        <p>
          © 2026 IAbogados · Colombia ·{" "}
          <span className="text-oro-intenso">Experiencia Inteligente en el Derecho</span>
        </p>
      </footer>
    </main>
  );
}