import { z } from "zod"; // Girdi doğrulama kütüphanesi
import { liderlikGetir } from "@/lib/liderlik"; // Sıralamayı hesaplar
import { uyeGetir } from "@/lib/yetki"; // Giriş yapan üyeyi getirir

// Liderlik tablosunu JSON olarak verir: /api/liderlik?aralik=hafta
export async function GET(istek: Request) {
  // Giriş yapmayanı reddeder
  if (!(await uyeGetir())) return Response.json({ hata: "Giriş yapmalısın" }, { status: 401 });

  // Adresteki aralik değerini doğrular: yalnızca "hafta" ya da "tum" olabilir
  const aralik = z.enum(["hafta", "tum"]).safeParse(new URL(istek.url).searchParams.get("aralik"));
  if (!aralik.success) return Response.json({ hata: "Geçersiz aralık" }, { status: 400 });

  return Response.json(await liderlikGetir(aralik.data)); // Sıralamayı gönderir
}
