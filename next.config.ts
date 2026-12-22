import type { NextConfig } from "next"; // Ayarların tipini getirir

// Next.js ayarları
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      // CSS dosyalarını Tailwind ile işler
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig; // Ayarları Next.js'e verir
