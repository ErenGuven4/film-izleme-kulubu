import { z } from "zod"; // Girdi doğrulama kütüphanesi

// Giriş formunun kuralları
export const girisSemasi = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Geçerli bir e-posta yaz")), // Boşlukları siler, küçük harfe çevirir
  parola: z.string().min(8, "Parola en az 8 karakter olmalı").max(72, "Parola en fazla 72 karakter olabilir"),
});

// Kayıt formunun kuralları: giriş kurallarına ad ekler
export const kayitSemasi = girisSemasi.extend({
  ad: z.string().trim().min(2, "Ad en az 2 karakter olmalı").max(50, "Ad en fazla 50 karakter olabilir"),
});
