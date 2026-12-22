"use server"; // Bu dosyadaki fonksiyonlar yalnızca sunucuda çalışır (Server Action)

import { AuthError } from "next-auth"; // Giriş hatalarının türü
import { hash } from "bcryptjs"; // Parolayı hash'ler
import { signIn, signOut } from "@/auth"; // Giriş ve çıkış fonksiyonları
import { girisSemasi, kayitSemasi } from "@/lib/dogrulama"; // Form kuralları
import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı

// Formda gösterilecek hata mesajı (hata yoksa undefined)
type Hata = string | undefined;

// Yeni üye kaydeder
export async function kayitOl(_onceki: Hata, form: FormData): Promise<Hata> {
  const sonuc = kayitSemasi.safeParse(Object.fromEntries(form)); // Formu sunucuda doğrular
  if (!sonuc.success) return sonuc.error.issues[0].message; // İlk hatayı forma gönderir
  const { ad, email, parola } = sonuc.data;

  // Aynı e-posta ile ikinci kaydı engeller
  if (await prisma.user.findUnique({ where: { email } })) return "Bu e-posta zaten kayıtlı";

  // Üyeyi kaydeder: parola hash'lenir, rol şemadan otomatik olarak PLAYER gelir
  await prisma.user.create({ data: { name: ad, email, passwordHash: await hash(parola, 10) } });

  // Kayıttan sonra otomatik giriş yapar ve ana sayfaya gider
  await signIn("credentials", { email, parola, redirectTo: "/" });
}

// Üye girişi yapar
export async function girisYap(_onceki: Hata, form: FormData): Promise<Hata> {
  const sonuc = girisSemasi.safeParse(Object.fromEntries(form)); // Formu sunucuda doğrular
  if (!sonuc.success) return sonuc.error.issues[0].message; // İlk hatayı forma gönderir

  try {
    await signIn("credentials", { ...sonuc.data, redirectTo: "/" }); // Başarılıysa ana sayfaya gider
  } catch (hata) {
    if (hata instanceof AuthError) return "E-posta veya parola hatalı"; // Yanlış bilgi girilmiş
    throw hata; // Yönlendirme de hata gibi gelir, onu Next.js'e bırakır
  }
}

// Çıkış yapar ve giriş sayfasına gider
export async function cikisYap() {
  await signOut({ redirectTo: "/giris" });
}
