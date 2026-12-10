import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  // Necesario para Turso/libSQL en Next.js 15
  serverExternalPackages: ["@libsql/client"],
};

export default nextConfig;