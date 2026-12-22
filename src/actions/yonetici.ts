"use server"; // Bu dosyadaki fonksiyonlar yalnızca sunucuda çalışır (Server Action)

import { revalidatePath } from "next/cache"; // Sayfayı yeni veriyle yeniler
import { gorevSemasi, idSemasi, rozetSemasi } from "@/lib/dogrulama"; // Form kuralları
import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı
import { yoneticiGerekli } from "@/lib/yetki"; // Yönetici kontrolü

// Formda gösterilecek hata mesajı (hata yoksa undefined)
type Hata = string | undefined;

// Rozet ekler, formda id varsa o rozeti günceller
export async function rozetKaydet(_onceki: Hata, form: FormData): Promise<Hata> {
  await yoneticiGerekli(); // Yönetici olmayanı durdurur
  const sonuc = rozetSemasi.safeParse(Object.fromEntries(form)); // Formu sunucuda doğrular
  if (!sonuc.success) return sonuc.error.issues[0].message; // İlk hatayı forma gönderir
  const { id, ...rozet } = sonuc.data;

  // Aynı adda başka bir rozet varsa durdurur
  const ayni = await prisma.badge.findUnique({ where: { name: rozet.name } });
  if (ayni && ayni.id !== id) return "Bu adda bir rozet zaten var";

  if (id) await prisma.badge.updateMany({ where: { id }, data: rozet }); // Var olan rozeti günceller
  else await prisma.badge.create({ data: rozet }); // Yeni rozet ekler
  revalidatePath("/yonetici"); // Listeyi yeniler
}

// Rozeti siler
export async function rozetSil(form: FormData) {
  await yoneticiGerekli(); // Yönetici olmayanı durdurur
  await prisma.badge.deleteMany({ where: { id: idSemasi.parse(form.get("id")) } });
  revalidatePath("/yonetici"); // Listeyi yeniler
}

// Görev ekler, formda id varsa o görevi günceller
export async function gorevKaydet(_onceki: Hata, form: FormData): Promise<Hata> {
  await yoneticiGerekli(); // Yönetici olmayanı durdurur
  const sonuc = gorevSemasi.safeParse(Object.fromEntries(form)); // Formu sunucuda doğrular
  if (!sonuc.success) return sonuc.error.issues[0].message; // İlk hatayı forma gönderir
  const { id, ...gorev } = sonuc.data;

  // Seçilen film ve tür gerçekten var mı diye bakar
  if (gorev.filmId && !(await prisma.film.count({ where: { id: gorev.filmId } }))) return "Film bulunamadı";
  if (gorev.genre && !(await prisma.film.count({ where: { genre: gorev.genre } }))) return "Tür bulunamadı";

  if (id) await prisma.quest.updateMany({ where: { id }, data: gorev }); // Var olan görevi günceller
  else await prisma.quest.create({ data: gorev }); // Yeni görev ekler
  revalidatePath("/yonetici"); // Listeyi yeniler
}

// Görevi siler
export async function gorevSil(form: FormData) {
  await yoneticiGerekli(); // Yönetici olmayanı durdurur
  await prisma.quest.deleteMany({ where: { id: idSemasi.parse(form.get("id")) } });
  revalidatePath("/yonetici"); // Listeyi yeniler
}
