"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface Expediente {
  id: string;
  numero: string;
  cliente: string;
  asunto: string;
  juzgado: string;
  ciudad: string;
  estado: string;
  created_at: string;
}

interface PlanInfo {
  plan_id: string;
  nombre: string;
  expedientes_usados: number;
  max_expedientes: number;
  llamadas_ia_usadas: number;
  max_llamadas_ia: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [expedientes, setExpedientes] = useState<Expediente[]>([]);
  const [planInfo, setPlanInfo] = useState<PlanInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [nuevoExpediente, setNuevoExpediente] = useState({
    numero: "",
    cliente: "",
    asunto: "",
    juzgado: "",
    ciudad: "",
  });
  const [creando, setCreando] = useState(false);
  const cargado = useRef(false);

  useEffect(() => {
    if (cargado.current) return;
    cargado.current = true;
    const token = localStorage.getItem("iabogar_token");
    if (!token) {
      router.push("/login");
      return;
    }
    cargarExpedientes();
    cargarPlan();
  }, []);

  const cargarPlan = async () => {
    try {
      const token = localStorage.getItem("iabogar_token");
      const res = await fetch("/api/v1/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.abogado) {
        const resPlanes = await fetch("/api/v1/planes");
        const dataPlanes = await resPlanes.json();
        const plan = dataPlanes.planes?.find(
          (p: any) => p.id === data.abogado.plan_id
        );
        setPlanInfo({
          plan_id: data.abogado.plan_id || "free",
          nombre: plan?.nombre || "Free",
          expedientes_usados: data.abogado.expedientes_usados || 0,
          max_expedientes: plan?.max_expedientes || 3,
          llamadas_ia_usadas: data.abogado.llamadas_ia_usadas || 0,
          max_llamadas_ia: plan?.max_llamadas_ia || 10,
        });
      }
    } catch (err) {
      console.error("Error cargando plan:", err);
    }
  };

  const cargarExpedientes = async () => {
    setError(null);
    try {
      const token = localStorage.getItem("iabogar_token");
      if (!token) {
        router.push("/login");
        return;
      }
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      const res = await fetch("/api/v1/expedientes", {
        signal: controller.signal,
        headers: { Authorization: `Bearer ${token}` },
      });
      clearTimeout(timeout);
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem("iabogar_token");
          localStorage.removeItem("iabogar_abogado");
          router.push("/login");
          return;
        }
        throw new Error(
          `Error ${res.status}: ${data.message || "Respuesta inválida"}`
        );
      }
      if (!Array.isArray(data.expedientes)) {
        throw new Error("Formato inesperado");
      }
      setExpedientes(data.expedientes);
    } catch (err: any) {
      setError(
        err.name === "AbortError"
          ? "El servidor tardó demasiado"
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCrear = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreando(true);
    try {
      const token = localStorage.getItem("iabogar_token");
      if (!token) {
        router.push("/login");
        return;
      }
      const res = await fetch("/api/v1/expedientes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(nuevoExpediente),
      });
      if (res.ok) {
        setMostrarFormulario(false);
        setNuevoExpediente({
          numero: "",
          cliente: "",
          asunto: "",
          juzgado: "",
          ciudad: "",
        });
        await cargarExpedientes();
        await cargarPlan();
      } else {
        const err = await res.json();
        if (res.status === 429) {
          alert(`⚠️ ${err.message}\n\n¿Deseas ver los planes disponibles?`);
          router.push("/planes");
          return;
        }
        alert(`Error al crear: ${err.message || err.error}`);
      }
    } catch (err) {
      alert("Error de conexión al crear el expediente");
    } finally {
      setCreando(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("iabogar_token");
    localStorage.removeItem("iabogar_abogado");
    router.push("/login");
  };

  const getIconoPlan = (planId: string) => {
    switch (planId) {
      case "free":
        return "🆓";
      case "pro":
        return "⚡";
      case "premium":
        return "👑";
      default:
        return "📦";
    }
  };

  const getColorPlan = (planId: string) => {
    switch (planId) {
      case "free":
        return {
          bg: "rgba(107,114,128,0.2)",
          border: "rgba(107,114,128,0.4)",
          text: "#9CA3AF",
        };
      case "pro":
        return {
          bg: "rgba(218,165,32,0.2)",
          border: "rgba(218,165,32,0.5)",
          text: "#FFE066",
        };
      case "premium":
        return {
          bg: "rgba(139,92,246,0.2)",
          border: "rgba(139,92,246,0.5)",
          text: "#C4B5FD",
        };
      default:
        return {
          bg: "rgba(107,114,128,0.2)",
          border: "rgba(107,114,128,0.4)",
          text: "#9CA3AF",
        };
    }
  };

  const fases = [
    { id: "investigacion", nombre: "Investigación", icono: "🔍", color: "#3B82F6" },
    { id: "analisis", nombre: "Análisis", icono: "🧠", color: "#8B5CF6" },
    { id: "redaccion", nombre: "Redacción", icono: "✍️", color: "#10B981" },
    { id: "revision", nombre: "Revisión", icono: "⚖️", color: "#F59E0B" },
    { id: "presentacion", nombre: "Presentación", icono: "📊", color: "#EF4444" },
  ];

  const colorPlan = planInfo ? getColorPlan(planInfo.plan_id) : null;
  const cercaDelLimite =
    planInfo && planInfo.expedientes_usados >= planInfo.max_expedientes - 1;
  const porcentajeUsoIA = planInfo
    ? (planInfo.llamadas_ia_usadas / planInfo.max_llamadas_ia) * 100
    : 0;

  const getColorAlertaIA = () => {
    if (porcentajeUsoIA >= 90) return "#EF4444";
    if (porcentajeUsoIA >= 70) return "#F59E0B";
    if (porcentajeUsoIA >= 50) return "#3B82F6";
    return colorPlan?.text || "#9CA3AF";
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/Abogado.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#07182B]/60 via-[#102B4E]/50 to-[#07182B]/70" />

      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="border-b border-white/20 backdrop-blur-md bg-white/5">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-2xl font-serif font-bold text-white drop-shadow-md">
                  IAbogar Dashboard
                </h1>
                <p className="text-sm text-[#E4D2A4]">Expedientes Jurídicos</p>
              </div>
              {planInfo && colorPlan && (
                <button
                  onClick={() => router.push("/planes")}
                  className="relative flex items-center gap-3 px-4 py-2 rounded-full transition-all hover:scale-105"
                  style={{
                    background: colorPlan.bg,
                    border: `1px solid ${colorPlan.border}`,
                    boxShadow: `0 0 12px ${colorPlan.border}`,
                  }}
                  title={`Plan ${planInfo.nombre} | ${planInfo.expedientes_usados}/${planInfo.max_expedientes} expedientes | ${planInfo.llamadas_ia_usadas}/${planInfo.max_llamadas_ia} llamadas IA`}
                >
                  <span className="text-lg">
                    {getIconoPlan(planInfo.plan_id)}
                  </span>
                  <span
                    className="font-bold text-sm uppercase tracking-wider"
                    style={{ color: colorPlan.text }}
                  >
                    {planInfo.nombre}
                  </span>
                  <div className="flex items-center gap-1 ml-2 pl-2 border-l border-white/20">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: getColorAlertaIA() }}
                    >
                      🤖 {planInfo.llamadas_ia_usadas}/
                      {planInfo.max_llamadas_ia}
                    </span>
                  </div>
                  {cercaDelLimite && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 animate-pulse ring-2 ring-[#07182B]"></span>
                  )}
                </button>
              )}
            </div>

            {/* 🔧 HEADER CON BOTÓN MARKETING AGREGADO */}
            <div className="flex gap-3 items-center flex-wrap">
              <button
                onClick={() => router.push("/dashboard/estadisticas")}
                className="px-4 py-3 rounded-xl font-semibold text-white bg-[#DAA520]/20 border border-[#DAA520]/40 hover:bg-[#DAA520]/30 transition-all"
              >
                📊 Estadísticas
              </button>
              <button
                onClick={() => router.push("/planes")}
                className="px-4 py-3 rounded-xl font-semibold text-white bg-purple-500/20 border border-purple-500/40 hover:bg-purple-500/30 transition-all"
              >
                💳 Planes
              </button>
              <button
                onClick={() => router.push("/dashboard/plantillas")}
                className="px-4 py-3 rounded-xl font-semibold text-white bg-[#3B82F6]/20 border border-[#3B82F6]/40 hover:bg-[#3B82F6]/30 transition-all"
              >
                📋 Plantillas
              </button>
              <button
                onClick={() => router.push("/dashboard/prompts")}
                className="px-4 py-3 rounded-xl font-semibold text-white bg-[#10B981]/20 border border-[#10B981]/40 hover:bg-[#10B981]/30 transition-all"
              >
                🧾 Prompts
              </button>
              {/* 🆕 BOTÓN MARKETING - Estilo 3D acrílico rosa/magenta */}
              <button
                onClick={() => router.push("/dashboard/marketing")}
                className="px-4 py-3 rounded-xl font-semibold text-white bg-[#EC4899]/20 border border-[#EC4899]/40 hover:bg-[#EC4899]/30 transition-all"
                title="100 posts jurídicos listos para publicar"
              >
                📣 Marketing
              </button>
              <button
                onClick={cargarExpedientes}
                className="px-4 py-3 rounded-xl font-semibold text-white bg-white/10 border border-white/30 hover:bg-white/20 transition-all"
              >
                🔄 Recargar
              </button>
              <button
                onClick={() => setMostrarFormulario(true)}
                className="px-6 py-3 rounded-xl font-semibold text-[#07182B] transition-all"
                style={{
                  background:
                    "linear-gradient(180deg, #E4D2A4 0%, #DAA520 40%, #B8860B 100%)",
                  boxShadow:
                    "0 4px 0 #8B6914, 0 8px 16px rgba(218,165,32,0.4)",
                }}
              >
                + Nuevo Expediente
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-3 rounded-xl font-semibold text-white bg-red-500/20 border border-red-500/40 hover:bg-red-500/30 transition-all"
              >
                🚪 Salir
              </button>
            </div>
          </div>
        </header>

        {planInfo?.plan_id === "free" && cercaDelLimite && (
          <div className="max-w-7xl mx-auto px-6 pt-4 w-full">
            <div
              className="rounded-xl px-4 py-3 flex items-center justify-between"
              style={{
                background:
                  "linear-gradient(90deg, rgba(245,158,11,0.15), rgba(239,68,68,0.15))",
                border: "1px solid rgba(245,158,11,0.4)",
              }}
            >
              <p className="text-sm text-white">
                <span className="font-bold text-[#FDE68A]">
                  ⚠️ Estás cerca del límite:
                </span>{" "}
                {planInfo.expedientes_usados}/{planInfo.max_expedientes}{" "}
                expedientes usados
              </p>
              <button
                onClick={() => router.push("/planes")}
                className="px-4 py-2 rounded-lg font-semibold text-[#07182B] text-sm hover:scale-105 transition-all"
                style={{
                  background:
                    "linear-gradient(180deg, #FFE066 0%, #DAA520 100%)",
                  boxShadow: "0 3px 0 #8B6914",
                }}
              >
                ⬆️ Mejorar Plan
              </button>
            </div>
          </div>
        )}

        <div className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">
          {loading ? (
            <div className="text-center py-12">
              <div className="text-4xl mb-4 animate-pulse">⏳</div>
              <p className="text-white">Cargando expedientes...</p>
            </div>
          ) : error ? (
            <div
              className="rounded-2xl border border-red-500/40 p-6 max-w-lg mx-auto text-center"
              style={{ background: "rgba(239, 68, 68, 0.1)" }}
            >
              <div className="text-4xl mb-3">❌</div>
              <h3 className="text-lg font-bold text-red-300 mb-2">
                Error al cargar expedientes
              </h3>
              <p className="text-white/70 text-sm mb-4">{error}</p>
              <button
                onClick={cargarExpedientes}
                className="px-5 py-2 rounded-xl font-semibold text-[#07182B]"
                style={{
                  background:
                    "linear-gradient(180deg, #E4D2A4 0%, #DAA520 40%, #B8860B 100%)",
                }}
              >
                🔄 Reintentar
              </button>
            </div>
          ) : expedientes.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📁</div>
              <h3 className="text-xl font-serif font-bold text-white mb-2">
                No tienes expedientes
              </h3>
              <p className="text-white/60 mb-6">
                Crea tu primer expediente para comenzar
              </p>
              <button
                onClick={() => setMostrarFormulario(true)}
                className="px-6 py-3 rounded-xl font-semibold text-[#07182B]"
                style={{
                  background:
                    "linear-gradient(180deg, #E4D2A4 0%, #DAA520 40%, #B8860B 100%)",
                  boxShadow:
                    "0 4px 0 #8B6914, 0 8px 16px rgba(218,165,32,0.4)",
                }}
              >
                + Crear primer expediente
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {expedientes.map((exp) => (
                <div
                  key={exp.id}
                  className="relative rounded-2xl border border-white/30 backdrop-blur-md p-6 cursor-pointer hover:border-[#DAA520]/50 transition-all"
                  style={{
                    background: "rgba(255, 255, 255, 0.06)",
                    boxShadow: "0 15px 30px -8px rgba(0, 0, 0, 0.25)",
                  }}
                  onClick={() =>
                    router.push(`/dashboard/expediente/${exp.id}`)
                  }
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">
                        {exp.numero}
                      </h3>
                      <p className="text-sm text-[#E4D2A4]">{exp.cliente}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        exp.estado === "activo"
                          ? "bg-green-500/20 text-green-300 border border-green-500/30"
                          : "bg-gray-500/20 text-gray-300 border border-gray-500/30"
                      }`}
                    >
                      {exp.estado}
                    </span>
                  </div>
                  <p className="text-white/80 text-sm mb-4 line-clamp-2">
                    {exp.asunto}
                  </p>
                  <div className="space-y-2 text-xs text-white/60 mb-4">
                    {exp.juzgado && <p>🏛️ {exp.juzgado}</p>}
                    {exp.ciudad && <p>📍 {exp.ciudad}</p>}
                    <p>
                      📅{" "}
                      {new Date(exp.created_at).toLocaleDateString("es-CO")}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {fases.map((fase) => (
                      <button
                        key={fase.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          router.push(`/dashboard/expediente/${exp.id}`);
                        }}
                        className="flex-1 py-2 rounded-lg text-xs font-medium text-white hover:opacity-80 transition-all"
                        style={{
                          background: `${fase.color}30`,
                          border: `1px solid ${fase.color}50`,
                        }}
                        title={fase.nombre}
                      >
                        {fase.icono}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {mostrarFormulario && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div
              className="rounded-2xl border border-white/30 backdrop-blur-md p-8 max-w-md w-full"
              style={{
                background: "rgba(7, 24, 43, 0.95)",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
              }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-serif font-bold text-white">
                  Nuevo Expediente
                </h2>
                <button
                  onClick={() => setMostrarFormulario(false)}
                  className="text-white/60 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>
              <form onSubmit={handleCrear} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#E4D2A4] mb-2">
                    Número de expediente *
                  </label>
                  <input
                    type="text"
                    value={nuevoExpediente.numero}
                    onChange={(e) =>
                      setNuevoExpediente({
                        ...nuevoExpediente,
                        numero: e.target.value,
                      })
                    }
                    placeholder="EXP-2026-002"
                    required
                    className="w-full px-4 py-3 rounded-xl text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-[#DAA520]/50"
                    style={{
                      background: "rgba(255, 255, 255, 0.08)",
                      border: "1px solid rgba(255, 255, 255, 0.25)",
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#E4D2A4] mb-2">
                    Cliente *
                  </label>
                  <input
                    type="text"
                    value={nuevoExpediente.cliente}
                    onChange={(e) =>
                      setNuevoExpediente({
                        ...nuevoExpediente,
                        cliente: e.target.value,
                      })
                    }
                    placeholder="Nombre del cliente"
                    required
                    className="w-full px-4 py-3 rounded-xl text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-[#DAA520]/50"
                    style={{
                      background: "rgba(255, 255, 255, 0.08)",
                      border: "1px solid rgba(255, 255, 255, 0.25)",
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#E4D2A4] mb-2">
                    Asunto *
                  </label>
                  <textarea
                    value={nuevoExpediente.asunto}
                    onChange={(e) =>
                      setNuevoExpediente({
                        ...nuevoExpediente,
                        asunto: e.target.value,
                      })
                    }
                    placeholder="Descripción del caso"
                    required
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-[#DAA520]/50 resize-none"
                    style={{
                      background: "rgba(255, 255, 255, 0.08)",
                      border: "1px solid rgba(255, 255, 255, 0.25)",
                    }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#E4D2A4] mb-2">
                      Juzgado
                    </label>
                    <input
                      type="text"
                      value={nuevoExpediente.juzgado}
                      onChange={(e) =>
                        setNuevoExpediente({
                          ...nuevoExpediente,
                          juzgado: e.target.value,
                        })
                      }
                      placeholder="Juzgado..."
                      className="w-full px-4 py-3 rounded-xl text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-[#DAA520]/50"
                      style={{
                        background: "rgba(255, 255, 255, 0.08)",
                        border: "1px solid rgba(255, 255, 255, 0.25)",
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#E4D2A4] mb-2">
                      Ciudad
                    </label>
                    <input
                      type="text"
                      value={nuevoExpediente.ciudad}
                      onChange={(e) =>
                        setNuevoExpediente({
                          ...nuevoExpediente,
                          ciudad: e.target.value,
                        })
                      }
                      placeholder="Ciudad..."
                      className="w-full px-4 py-3 rounded-xl text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-[#DAA520]/50"
                      style={{
                        background: "rgba(255, 255, 255, 0.08)",
                        border: "1px solid rgba(255, 255, 255, 0.25)",
                      }}
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setMostrarFormulario(false)}
                    className="flex-1 px-4 py-3 rounded-xl font-semibold text-white bg-white/10 border border-white/30 hover:bg-white/20 transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={creando}
                    className="flex-1 px-4 py-3 rounded-xl font-semibold text-[#07182B] disabled:opacity-60"
                    style={{
                      background:
                        "linear-gradient(180deg, #E4D2A4 0%, #DAA520 40%, #B8860B 100%)",
                      boxShadow:
                        "0 4px 0 #8B6914, 0 8px 16px rgba(218,165,32,0.4)",
                    }}
                  >
                    {creando ? "Creando..." : "Crear Expediente"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}