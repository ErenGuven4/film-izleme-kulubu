import "dotenv/config"; // .env dosyasındaki gizli bilgileri okur
import { defineConfig } from "prisma/config"; // Prisma'nın ayar fonksiyonunu getirir

// Prisma komutlarının ayarları
export default defineConfig({
  schema: "prisma/schema.prisma", // Tabloların tanımlandığı dosya
  migrations: {
    path: "prisma/migrations", // Şema değişikliklerinin saklandığı klasör
    seed: "tsx prisma/seed.ts", // Örnek veriyi ekleyen komut
  },
  datasource: { url: process.env.DATABASE_URL }, // Veritabanı adresi (.env dosyasından gelir)
});
