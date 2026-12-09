import { unstable_cache } from "next/cache";
import { getDb } from "@/lib/turso";
import DashboardClient from "./DashboardClient";

const obtenerExpedientes = unstable_cache(
  async () => {
    const db = getDb();
    const result = await db.execute(
      `SELECT * FROM expedientes WHERE estado != 'eliminado' ORDER BY created_at DESC`
    );
    return JSON.parse(JSON.stringify(result.rows));
  },
  ["expedientes-dashboard"],
  { revalidate: 3600 }
);

export default async function DashboardPage() {
  let expedientes = [];

  try {
    expedientes = await obtenerExpedientes();
  } catch (error) {
    console.error("Error al cargar expedientes:", error);
  }

  // 🆕 Datos del usuario (ajusta según tu lógica de auth real)
  const usuario = {
    nombre: "Dr. Camilo",
    iniciales: "DC",
    plan: "PRO",
    usados: 3,
    maximo: 100,
  };

  return (
    <DashboardClient
      expedientes={expedientes}
      usuario={usuario}
    />
  );
}