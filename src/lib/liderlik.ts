import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı
import { seviyeBul } from "@/lib/seviye"; // Puandan seviyeyi bulur
import { haftaBasi } from "@/lib/tarih"; // Pazartesi 00:00 anını bulur

// Seçilebilen zaman aralıkları: bu hafta ve tüm zamanlar
export type Aralik = "hafta" | "tum";

// Tablodaki bir satır
export type Satir = { id: number; ad: string; puan: number; seviye: number };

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

  // Sıralamadaki üyelerin adlarını ve bütün puanlarını getirir
  const uyeler = await prisma.user.findMany({
    where: { id: { in: toplamlar.map((t) => t.userId) } },
    select: { id: true, name: true, pointLogs: { select: { points: true } } },
  });

  // Puanları adlarla ve seviyelerle birleştirir (seviye her zaman toplam puana göredir)
  return toplamlar.map((t) => {
    const uye = uyeler.find((u) => u.id === t.userId);
    const toplam = uye?.pointLogs.reduce((ara, kayit) => ara + kayit.points, 0) ?? 0;
    return { id: t.userId, ad: uye?.name ?? "Silinmiş üye", puan: t._sum.points ?? 0, seviye: seviyeBul(toplam).no };
  });
}
