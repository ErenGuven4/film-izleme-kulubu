import Image from "next/image"; // Görsel bileşeni
import Link from "next/link"; // Sayfalar arası geçiş bağlantısı
import { rozetGorseli, seviyeGorseli } from "@/lib/gorseller"; // Görsellerin adresleri
import { seviyeler } from "@/lib/seviye"; // Seviye bilgileri
import { uyeGetir } from "@/lib/yetki"; // Giriş yapan üyeyi getirir

// Kulübün nasıl çalıştığını anlatan üç adım
const adimlar = [
  { gorsel: rozetGorseli("FILM_COUNT"), baslik: "Film izle", yazi: "İzlediğin her film 20 puan" },
  { gorsel: rozetGorseli("REVIEW_COUNT"), baslik: "Yorum yaz", yazi: "Her yorum 30 puan" },
  { gorsel: rozetGorseli("QUEST_COUNT"), baslik: "Görev tamamla", yazi: "Haftanın filmini izle, ek puan kazan" },
];

// Ana sayfa
export default async function Home() {
  const uye = await uyeGetir(); // Giriş yapılmamışsa null olur

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 text-center">
      {/* Sinema salonu görseli */}
      <Image src="/gorseller/sinema.svg" alt="Perdeleri açık bir sinema salonu" width={1200} height={520} preload className="h-56 w-full rounded-2xl object-cover sm:h-auto" />
      <h1 className="baslik mt-8 text-4xl sm:text-6xl">Film İzleme Kulübü</h1>
      <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">Film izle, yorum yaz, puan ve rozet kazan.</p>
      {/* Üyeye filmler, ziyaretçiye kayıt düğmesi gösterir */}
      <Link href={uye ? "/filmler" : "/kayit"} className="mt-6 inline-block rounded-lg bg-amber-500 px-6 py-3 font-semibold text-zinc-950 hover:bg-amber-400">
        {uye ? "Filmlere git" : "Kulübe katıl"}
      </Link>

      {/* Üç adım kartı */}
      <ul className="mt-14 grid gap-6 sm:grid-cols-3">
        {adimlar.map((adim) => (
          <li key={adim.baslik} className="kart p-6">
            <Image src={adim.gorsel} alt="" width={120} height={120} className="mx-auto" />
            <h2 className="mt-3 text-lg font-semibold">{adim.baslik}</h2>
            <p>{adim.yazi}</p>
          </li>
        ))}
      </ul>

      {/* Bütün seviyeler */}
      <h2 className="baslik mt-14 text-3xl">Figüranlıktan efsaneliğe</h2>
      <ol className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-5">
        {seviyeler.map((seviye) => (
          <li key={seviye.no}>
            <Image src={seviyeGorseli(seviye.no)} alt="" width={140} height={140} className="mx-auto" />
            <p className="mt-2 font-semibold">{seviye.ad}</p>
            <p className="text-sm">{seviye.esik} puan</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
