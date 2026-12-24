"use server"; // Bu dosyadaki fonksiyonlar yalnızca sunucuda çalışır (Server Action)

import { revalidatePath } from "next/cache"; // Sayfayı yeni veriyle yeniler
import { idSemasi, yorumSemasi } from "@/lib/dogrulama"; // Form kuralları
import { gunlukSinir, odulVer, type Kazanc } from "@/lib/oyun"; // Puan, görev, rozet ve seviye hesabı
import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı
import { gunBasi } from "@/lib/tarih"; // Bugünün 00:00 anını bulur
import { uyeGerekli } from "@/lib/yetki"; // Giriş kontrolü

// Forma dönen sonuç: ya hata ya da kazanılanlar
type Sonuc = { hata?: string; kazanc?: Kazanc } | undefined;

// "İzledim" kaydı ekler ve ödülleri verir
export async function filmIzle(_onceki: Sonuc, form: FormData): Promise<Sonuc> {
  const uye = await uyeGerekli(); // Giriş yapmayanı durdurur
  const filmId = idSemasi.safeParse(form.get("filmId")); // Film numarasını sunucuda doğrular
  if (!filmId.success) return { hata: "Geçersiz film" };

  // Kayıt ve ödüller birlikte yazılır, biri başarısız olursa hiçbiri kaydedilmez
  const sonuc = await prisma.$transaction(async (tx) => {
    // Üyenin satırını kilitler: aynı anda gelen istekler sırayla işlenir, günlük sınır aşılamaz
    await tx.$queryRaw`SELECT id FROM "User" WHERE id = ${uye.id} FOR UPDATE`;

    const film = await tx.film.findUnique({ where: { id: filmId.data }, include: { watches: { where: { userId: uye.id } } } });
    if (!film) return { hata: "Film bulunamadı" };
    if (film.watches.length > 0) return { hata: "Bu filmi zaten kaydettin" };

    // Bugün kaydedilen filmleri sayar
    const bugun = await tx.watch.count({ where: { userId: uye.id, createdAt: { gte: gunBasi() } } });
    if (bugun >= gunlukSinir) return { hata: `Günde en fazla ${gunlukSinir} film kaydedebilirsin` };

    await tx.watch.create({ data: { userId: uye.id, filmId: film.id } }); // İzleme kaydını ekler
    return { kazanc: await odulVer(tx, uye.id, "film") }; // Puan, görev, rozet ve seviyeyi hesaplar
  });

  revalidatePath("/filmler"); // Film kartlarını yeniler
  return sonuc;
}

// İzlenen filme yorum ekler ve ödülleri verir
export async function yorumYaz(_onceki: Sonuc, form: FormData): Promise<Sonuc> {
  const uye = await uyeGerekli(); // Giriş yapmayanı durdurur
  const veri = yorumSemasi.safeParse(Object.fromEntries(form)); // Yorumu sunucuda doğrular
  if (!veri.success) return { hata: veri.error.issues[0].message };

  const sonuc = await prisma.$transaction(async (tx) => {
    // Yalnızca izlenmiş ve henüz yorumlanmamış filme yorum yazar
    const yazilan = await tx.watch.updateMany({
      where: { userId: uye.id, filmId: veri.data.filmId, review: null },
      data: { review: veri.data.yorum },
    });
    if (yazilan.count === 0) return { hata: "Bu filme yorum yazamazsın" }; // İzlenmemiş ya da zaten yorumlanmış
    return { kazanc: await odulVer(tx, uye.id, "yorum") }; // Puan, görev, rozet ve seviyeyi hesaplar
  });

  revalidatePath("/filmler"); // Film kartlarını yeniler
  return sonuc;
}
