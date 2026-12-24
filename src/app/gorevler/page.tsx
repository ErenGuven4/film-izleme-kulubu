import Image from "next/image"; // Görsel bileşeni
import Ilerleme from "@/components/Ilerleme"; // İlerleme çubuğu
import { turGorseli } from "@/lib/gorseller"; // Tür görselinin adresi
import { gorevSayisi, izlemeleriGetir } from "@/lib/oyun"; // Görev ilerlemesini hesaplar
import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı
import { uyeGerekli } from "@/lib/yetki"; // Giriş kontrolü

// Süren görevler sayfası
export default async function Gorevler() {
  const uye = await uyeGerekli(); // Giriş yapmayanı giriş sayfasına gönderir
  const simdi = new Date();

  // Süren görevleri ve üyenin izlediği filmleri aynı anda getirir
  const [gorevler, izlemeler] = await Promise.all([
    prisma.quest.findMany({
      where: { startsAt: { lte: simdi }, endsAt: { gte: simdi } },
      orderBy: { endsAt: "asc" }, // Önce bitecek olan üstte
      include: { film: true, users: { where: { userId: uye.id } } }, // users doluysa görev tamamlanmış
    }),
    izlemeleriGetir(prisma, uye.id),
  ]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="baslik text-3xl">Görevler</h1>
      {gorevler.length === 0 && <p className="mt-6">Şu an süren görev yok.</p>}
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {gorevler.map((gorev) => {
          const bitti = gorev.users.length > 0;
          const sayi = bitti ? gorev.target : gorevSayisi(izlemeler, gorev);
          return (
            <li key={gorev.id} className="kart">
              {/* Görevin türüne uygun görsel */}
              <Image src={turGorseli(gorev.genre ?? gorev.film?.genre)} alt="" width={640} height={400} className="aspect-8/5 w-full object-cover" />
              <div className="p-5">
                <h2 className="text-lg font-semibold">{gorev.title}</h2>
                <p className="my-2 font-bold text-amber-600 dark:text-amber-400">+{gorev.reward} puan</p>
                <Ilerleme deger={sayi} hedef={gorev.target} etiket={gorev.title} />
                <p className="mt-2 text-sm">
                  {bitti ? "✅ Tamamlandı" : `${sayi} / ${gorev.target} film`}, bitiş:{" "}
                  {gorev.endsAt.toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
