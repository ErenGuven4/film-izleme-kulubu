import Image from "next/image"; // Görsel bileşeni
import FilmFormu from "@/components/FilmFormu"; // İzledim düğmesi ve yorum formu
import { turGorseli } from "@/lib/gorseller"; // Tür görselinin adresi
import { gunlukSinir } from "@/lib/oyun"; // Günlük film sınırı
import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı
import { gunBasi } from "@/lib/tarih"; // Bugünün 00:00 anını bulur
import { uyeGerekli } from "@/lib/yetki"; // Giriş kontrolü

// Film listesi: izleme kaydı ve yorum
export default async function Filmler() {
  const uye = await uyeGerekli(); // Giriş yapmayanı giriş sayfasına gönderir

  // Filmleri, üyenin kendi izleme kaydıyla birlikte getirir
  const filmler = await prisma.film.findMany({
    orderBy: { title: "asc" },
    include: { watches: { where: { userId: uye.id } } },
  });

  // Bugün kaydedilen filmleri sayar ve kalan hakkı bulur
  const bugun = filmler.filter((film) => film.watches[0]?.createdAt >= gunBasi()).length;
  const kalanHak = Math.max(0, gunlukSinir - bugun);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="baslik text-3xl">Filmler</h1>
      <p className="mt-2">Bugün {kalanHak} film daha kaydedebilirsin.</p>
      <ul className="mt-6 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filmler.map((film) => (
          <li key={film.id} className="kart">
            {/* Tür görselinin üstüne film adını yazar, alttaki koyu geçiş yazıyı okunur yapar */}
            <div className="relative">
              <Image src={turGorseli(film.genre)} alt="" width={640} height={400} className="aspect-8/5 w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black to-transparent px-4 pt-12 pb-3 text-white">
                <h2 className="baslik text-xl">{film.title}</h2>
                <p className="text-sm">{film.year}, {film.genre}</p>
              </div>
            </div>
            <div className="p-4">
              <FilmFormu filmId={film.id} izlendi={film.watches.length > 0} yorum={film.watches[0]?.review} hakVar={kalanHak > 0} />
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
