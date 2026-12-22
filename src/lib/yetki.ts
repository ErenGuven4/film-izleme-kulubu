import { redirect } from "next/navigation"; // Başka sayfaya yönlendirir
import { auth } from "@/auth"; // Oturumu okur
import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı

// Giriş yapan üyeyi veritabanından getirir, giriş yoksa null döndürür
export async function uyeGetir() {
  const oturum = await auth(); // Çerezdeki oturumu okur
  if (!oturum?.user?.id) return null; // Giriş yapılmamış

  return prisma.user.findUnique({
    where: { id: Number(oturum.user.id) },
    omit: { passwordHash: true }, // Parola hash'ini dışarıda bırakır
  });
}

// Giriş yapmayanı giriş sayfasına gönderir
export async function uyeGerekli() {
  const uye = await uyeGetir();
  if (!uye) redirect("/giris");
  return uye;
}

// Yönetici olmayanı ana sayfaya gönderir
export async function yoneticiGerekli() {
  const uye = await uyeGerekli();
  if (uye.role !== "ADMIN") redirect("/");
  return uye;
}
