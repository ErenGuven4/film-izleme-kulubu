import { PrismaPg } from "@prisma/adapter-pg"; // PostgreSQL bağlantısını sağlar
import { PrismaClient } from "@/generated/prisma/client"; // Tablolara erişim sağlar

// Geliştirme sırasında bağlantıyı saklamak için ortak alan
const ortak = globalThis as unknown as { prisma?: PrismaClient };

// Varsa eski bağlantıyı kullanır, yoksa yenisini açar
export const prisma =
  ortak.prisma ??
  new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }), // Adresi .env dosyasından alır
  });

// Geliştirmede her kayıtta yeni bağlantı açılmasını önler
if (process.env.NODE_ENV !== "production") ortak.prisma = prisma;
