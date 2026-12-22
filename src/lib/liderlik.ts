import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı

// Seçilebilen zaman aralıkları: bu hafta ve tüm zamanlar
export type Aralik = "hafta" | "tum";

// Tablodaki bir satır
export type Satir = { id: number; ad: string; puan: number };

// Bu haftanın pazartesi 00:00 anını bulur (Türkiye saatiyle)
function haftaBasi() {
  const ucSaat = 3 * 60 * 60 * 1000; // Türkiye, UTC'den 3 saat ileridedir
  const gun = new Date(Date.now() + ucSaat); // Türkiye'deki şu an
  gun.setUTCDate(gun.getUTCDate() - ((gun.getUTCDay() + 6) % 7)); // Pazartesiye geri gider
  gun.setUTCHours(0, 0, 0, 0); // Saati gece yarısı yapar
  return new Date(gun.getTime() - ucSaat); // Tekrar UTC'ye çevirir
}

// En çok puan kazanan 20 üyeyi getirir
export async function liderlikGetir(aralik: Aralik): Promise<Satir[]> {
  // Puan kayıtlarını üyelere göre toplar ve büyükten küçüğe sıralar
  const toplamlar = await prisma.pointLog.groupBy({
    by: ["userId"],
    where: aralik === "hafta" ? { createdAt: { gte: haftaBasi() } } : {}, // Haftalıkta yalnızca bu haftayı sayar
    _sum: { points: true },
    orderBy: [{ _sum: { points: "desc" } }, { userId: "asc" }], // Eşitlikte önce kayıt olan üstte
    take: 20,
  });

  // Sıralamadaki üyelerin adlarını getirir
  const uyeler = await prisma.user.findMany({
    where: { id: { in: toplamlar.map((t) => t.userId) } },
    select: { id: true, name: true },
  });

  // Puanlarla adları birleştirir
  return toplamlar.map((t) => ({
    id: t.userId,
    ad: uyeler.find((uye) => uye.id === t.userId)?.name ?? "Silinmiş üye",
    puan: t._sum.points ?? 0,
  }));
}
