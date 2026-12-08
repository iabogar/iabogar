import { unstable_cache } from "next/cache";
import MarketingBoard from "./MarketingBoard";
import { getDb } from "@/lib/turso";

const obtenerKitsMarketing = unstable_cache(
  async () => {
    const db = getDb();
    const result = await db.execute(
      "SELECT * FROM kits_marketing WHERE activo = 1 ORDER BY numero ASC"
    );
    return JSON.parse(JSON.stringify(result.rows));
  },
  ["kits-marketing"],
  {
    revalidate: 3600,
    tags: ["kits-marketing"],
  }
);

export default async function MarketingPage() {
  let posts = [];

  try {
    posts = await obtenerKitsMarketing();
  } catch (error) {
    console.error("Error al cargar los posts de marketing:", error);
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* 🖼️ FONDO CON IMAGEN abogado2.png */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/abogado2.png')" }}
      />
      {/* 🔧 Overlay más ligero para que se vea la imagen */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#07182B]/30 via-[#102B4E]/20 to-[#07182B]/40" />

      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">
          <MarketingBoard initialPosts={posts} />
        </div>
      </div>
    </main>
  );
}