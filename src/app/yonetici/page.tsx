import Image from "next/image"; // Görsel bileşeni
import GorevFormu from "@/components/GorevFormu"; // Görev formu
import RozetFormu from "@/components/RozetFormu"; // Rozet formu
import { rozetGorseli, turGorseli } from "@/lib/gorseller"; // Görsellerin adresleri
import { kosulAdlari } from "@/lib/kosullar"; // Koşulların Türkçe adları
import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı
import { yoneticiGerekli } from "@/lib/yetki"; // Yönetici kontrolü

// Yönetici paneli: rozet ve görev ekleme, düzenleme, silme
export default async function Yonetici() {
  await yoneticiGerekli(); // Yönetici olmayanı sayfadan çıkarır

  // Rozetleri, görevleri ve filmleri aynı anda getirir
  const [rozetler, gorevler, filmler] = await Promise.all([
    prisma.badge.findMany({ orderBy: { id: "asc" } }),
    prisma.quest.findMany({ orderBy: { endsAt: "asc" }, include: { film: true } }),
    prisma.film.findMany({ orderBy: { title: "asc" } }),
  ]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="baslik text-3xl">Yönetici paneli</h1>

      {/* Büyük ekranda iki sütun, küçük ekranda tek sütun */}
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="text-xl font-semibold">Rozetler</h2>
          {/* Tıklanınca açılan ekleme formu */}
          <details className="satir">
            <summary className="cursor-pointer font-semibold">+ Yeni rozet</summary>
            <RozetFormu />
          </details>
          {/* Her rozet bir satır, tıklanınca düzenleme formu açılır */}
          {rozetler.map((rozet) => (
            <details key={rozet.id} className="satir">
              <summary className="cursor-pointer">
                <Image src={rozetGorseli(rozet.condition)} alt="" width={36} height={36} className="mr-2 inline" />
                {rozet.icon} {rozet.name}{" "}
                <span className="text-sm text-zinc-600 dark:text-zinc-400">({kosulAdlari[rozet.condition]}: {rozet.target})</span>
              </summary>
              {/* key değişince form yeni bilgilerle baştan kurulur */}
              <RozetFormu key={JSON.stringify(rozet)} rozet={rozet} />
            </details>
          ))}
        </section>

        <section>
          <h2 className="text-xl font-semibold">Görevler</h2>
          {/* Tıklanınca açılan ekleme formu */}
          <details className="satir">
            <summary className="cursor-pointer font-semibold">+ Yeni görev</summary>
            <GorevFormu filmler={filmler} />
          </details>
          {/* Her görev bir satır, tıklanınca düzenleme formu açılır */}
          {gorevler.map((gorev) => (
            <details key={gorev.id} className="satir">
              <summary className="cursor-pointer">
                <Image src={turGorseli(gorev.genre ?? gorev.film?.genre)} alt="" width={56} height={35} className="mr-2 inline h-9 w-14 rounded object-cover" />
                {gorev.title}{" "}
                <span className="text-sm text-zinc-600 dark:text-zinc-400">
                  (+{gorev.reward} puan, bitiş: {gorev.endsAt.toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })})
                </span>
              </summary>
              {/* key değişince form yeni bilgilerle baştan kurulur */}
              <GorevFormu key={JSON.stringify(gorev)} gorev={gorev} filmler={filmler} />
            </details>
          ))}
        </section>
      </div>
    </main>
  );
}
