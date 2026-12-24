import type { Badge, Film, Prisma, Quest, Watch } from "@/generated/prisma/client"; // Tablo tipleri
import { seviyeBul } from "@/lib/seviye"; // Puandan seviyeyi bulur

// Puan kuralları: hangi eylem kaç puan
const puanlar = {
  film: { puan: 20, neden: "Film izledi" },
  yorum: { puan: 30, neden: "Yorum yazdı" },
};

// Bir günde en fazla kaç film kaydedilebilir
export const gunlukSinir = 2;

// Veritabanı bağlantısı (normal bağlantı ya da transaction olabilir)
type Vt = Prisma.TransactionClient;

// İzleme kaydı ve izlenen film
type Izleme = Watch & { film: Film };

// Bir eylemin kazandırdıkları, bildirimde gösterilir
export type Kazanc = {
  puan: number;
  gorevler: string[];
  rozetler: Pick<Badge, "name" | "condition">[];
  seviye: { no: number; ad: string } | null; // Seviye atlanmadıysa null
};

// Üyenin toplam puanını hesaplar
export async function toplamPuan(vt: Vt, userId: number) {
  const sonuc = await vt.pointLog.aggregate({ where: { userId }, _sum: { points: true } });
  return sonuc._sum.points ?? 0; // Hiç puanı yoksa 0
}

// Üyenin izlediği filmleri getirir
export function izlemeleriGetir(vt: Vt, userId: number) {
  return vt.watch.findMany({ where: { userId }, include: { film: true } });
}

// Görev için sayılan filmleri sayar: tarih, film ve tür uymalı
export function gorevSayisi(izlemeler: Izleme[], gorev: Quest) {
  return izlemeler.filter(
    (i) =>
      i.createdAt >= gorev.startsAt &&
      i.createdAt <= gorev.endsAt &&
      (!gorev.filmId || i.filmId === gorev.filmId) && // Film seçilmişse yalnızca o film
      (!gorev.genre || i.film.genre === gorev.genre), // Tür seçilmişse yalnızca o tür
  ).length;
}

// Rozet koşullarının her biri için üyenin sayısını verir
export async function rozetSayilari(vt: Vt, userId: number, izlemeler: Izleme[]) {
  return {
    FILM_COUNT: izlemeler.length, // İzlenen film
    REVIEW_COUNT: izlemeler.filter((i) => i.review).length, // Yazılan yorum
    GENRE_COUNT: new Set(izlemeler.map((i) => i.film.genre)).size, // Farklı tür (Set tekrarları siler)
    OLD_FILM_COUNT: izlemeler.filter((i) => i.film.year < 1980).length, // 1980 öncesi film
    QUEST_COUNT: await vt.userQuest.count({ where: { userId } }), // Tamamlanan görev
  };
}

// Eylemden sonra puan, görev, rozet ve seviyeyi hesaplar. Eylem kaydedildikten sonra, aynı transaction içinde çağrılır
export async function odulVer(tx: Vt, userId: number, eylem: keyof typeof puanlar): Promise<Kazanc> {
  const { puan, neden } = puanlar[eylem]; // Kaç puan verileceğine sunucu karar verir
  await tx.pointLog.create({ data: { userId, points: puan, reason: neden } }); // Puanı geçmişe yazar
  const kazanc: Kazanc = { puan, gorevler: [], rozetler: [], seviye: null };
  const izlemeler = await izlemeleriGetir(tx, userId);

  // Süren ve üyenin henüz tamamlamadığı görevleri getirir
  const simdi = new Date();
  const gorevler = await tx.quest.findMany({
    where: { startsAt: { lte: simdi }, endsAt: { gte: simdi }, users: { none: { userId } } },
  });
  for (const gorev of gorevler) {
    if (gorevSayisi(izlemeler, gorev) < gorev.target) continue; // Hedefe ulaşmadıysa atlar

    // Görevi tamamlandı olarak yazar, daha önce yazılmışsa (count 0) ödülü ikinci kez vermez
    const yeni = await tx.userQuest.createMany({ data: { userId, questId: gorev.id }, skipDuplicates: true });
    if (yeni.count === 0) continue;
    await tx.pointLog.create({ data: { userId, points: gorev.reward, reason: `Görev: ${gorev.title}` } }); // Ödülü verir
    kazanc.puan += gorev.reward;
    kazanc.gorevler.push(gorev.title);
  }

  // Üyede olmayan rozetlerden koşulu sağlananları seçer ve verir
  const sayilar = await rozetSayilari(tx, userId, izlemeler);
  const eksikler = await tx.badge.findMany({ where: { users: { none: { userId } } } });
  const kazanilan = eksikler.filter((rozet) => sayilar[rozet.condition] >= rozet.target);
  await tx.userBadge.createMany({ data: kazanilan.map((rozet) => ({ userId, badgeId: rozet.id })), skipDuplicates: true });
  kazanc.rozetler = kazanilan.map(({ name, condition }) => ({ name, condition }));

  // Eylemden önceki ve sonraki seviyeyi karşılaştırır
  const toplam = await toplamPuan(tx, userId);
  const seviye = seviyeBul(toplam);
  if (seviye.no > seviyeBul(toplam - kazanc.puan).no) kazanc.seviye = { no: seviye.no, ad: seviye.ad };

  return kazanc;
}
