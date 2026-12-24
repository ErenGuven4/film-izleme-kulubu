import { z } from "zod"; // Girdi doğrulama kütüphanesi
import { BadgeCondition } from "@/generated/prisma/enums"; // Şemadaki rozet koşulları

// Giriş formunun kuralları
export const girisSemasi = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Geçerli bir e-posta yaz")), // Boşlukları siler, küçük harfe çevirir
  parola: z.string().min(8, "Parola en az 8 karakter olmalı").max(72, "Parola en fazla 72 karakter olabilir"),
});

// Kayıt formunun kuralları: giriş kurallarına ad ekler
export const kayitSemasi = girisSemasi.extend({
  ad: z.string().trim().min(2, "Ad en az 2 karakter olmalı").max(50, "Ad en fazla 50 karakter olabilir"),
});

// Kayıt numarası: pozitif tam sayı olmalı (formdan yazı olarak gelir, coerce sayıya çevirir)
export const idSemasi = z.coerce.number("Geçersiz kayıt").int("Geçersiz kayıt").positive("Geçersiz kayıt");

// 1 ile 1000 arasında tam sayı (hedef ve ödül için)
const sayi = z.coerce.number("Sayı yaz").int("Tam sayı yaz").min(1, "En az 1 olmalı").max(1000, "En fazla 1000 olabilir");

// Rozet formunun kuralları (id yalnızca düzenlemede gelir)
export const rozetSemasi = z.object({
  id: idSemasi.optional(),
  name: z.string().trim().min(2, "Rozet adı en az 2 karakter olmalı").max(50, "Rozet adı en fazla 50 karakter olabilir"),
  description: z.string().trim().min(2, "Açıklama en az 2 karakter olmalı").max(200, "Açıklama en fazla 200 karakter olabilir"),
  icon: z.string().trim().min(1, "Simge yaz").max(10, "Simge çok uzun"),
  condition: z.enum(BadgeCondition, "Geçerli bir koşul seç"),
  target: sayi,
});

// Görev formunun kuralları (id yalnızca düzenlemede gelir)
export const gorevSemasi = z
  .object({
    id: idSemasi.optional(),
    title: z.string().trim().min(2, "Görev adı en az 2 karakter olmalı").max(100, "Görev adı en fazla 100 karakter olabilir"),
    startsAt: z.iso.date("Başlangıç tarihi seç").transform((gun) => new Date(`${gun}T00:00:00+03:00`)), // Türkiye saatiyle günün başı
    endsAt: z.iso.date("Bitiş tarihi seç").transform((gun) => new Date(`${gun}T23:59:59+03:00`)), // Türkiye saatiyle günün sonu
    target: sayi,
    reward: sayi,
    genre: z.string().transform((tur) => tur || null), // Boş seçim null olur
    filmId: z.string().transform((id) => (id ? Number(id) : null)).pipe(z.number("Geçersiz film").int("Geçersiz film").positive("Geçersiz film").nullable()), // Boş seçim null olur
  })
  .refine((g) => g.endsAt > g.startsAt, "Bitiş tarihi başlangıçtan önce olamaz")
  .refine((g) => !(g.genre && g.filmId), "Tür ya da film seç, ikisini birden seçme")
  .refine((g) => !g.filmId || g.target === 1, "Film seçilen görevde hedef 1 olmalı"); // Bir film yalnızca bir kez izlenebilir

// Yorum formunun kuralları
export const yorumSemasi = z.object({
  filmId: idSemasi,
  yorum: z.string().trim().min(200, "Yorum en az 200 karakter olmalı").max(2000, "Yorum en fazla 2000 karakter olabilir"),
});
