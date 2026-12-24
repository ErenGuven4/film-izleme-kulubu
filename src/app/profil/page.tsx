import Image from "next/image"; // Görsel bileşeni
import Ilerleme from "@/components/Ilerleme"; // İlerleme çubuğu
import { rozetGorseli, seviyeGorseli } from "@/lib/gorseller"; // Görsellerin adresleri
import { izlemeleriGetir, rozetSayilari, toplamPuan } from "@/lib/oyun"; // Puan ve rozet hesapları
import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı
import { seviyeBul, seviyeler } from "@/lib/seviye"; // Seviye bilgileri
import { uyeGerekli } from "@/lib/yetki"; // Giriş kontrolü

// Oyuncu profili: puan, seviye, rozetler ve puan geçmişi
export default async function Profil() {
  const uye = await uyeGerekli(); // Giriş yapmayanı giriş sayfasına gönderir

  // Gereken bilgileri aynı anda getirir
  const [puan, izlemeler, rozetler, gecmis] = await Promise.all([
    toplamPuan(prisma, uye.id),
    izlemeleriGetir(prisma, uye.id),
    prisma.badge.findMany({ orderBy: { id: "asc" }, include: { users: { where: { userId: uye.id } } } }), // users doluysa rozet kazanılmış
    prisma.pointLog.findMany({ where: { userId: uye.id }, orderBy: { id: "desc" }, take: 50 }), // Son 50 kazanç
  ]);
  const sayilar = await rozetSayilari(prisma, uye.id, izlemeler);
  const seviye = seviyeBul(puan);

  return (
    <main className="mx-auto max-w-5xl space-y-12 px-4 py-12">
      {/* Seviye kartı */}
      <section className="kart flex flex-col items-center gap-6 p-6 sm:flex-row sm:p-8">
        <Image src={seviyeGorseli(seviye.no)} alt="" width={180} height={180} preload />
        <div className="w-full">
          <h1 className="baslik text-3xl">{uye.name}</h1>
          <p className="mt-1 text-lg">{seviye.no}. seviye: {seviye.ad}</p>
          <p className="my-3 text-3xl font-bold text-amber-600 dark:text-amber-400">{puan} puan</p>
          {/* Son seviyede çubuk dolu görünür */}
          <Ilerleme
            deger={seviye.sonrakiEsik ? puan - seviye.esik : 1}
            hedef={seviye.sonrakiEsik ? seviye.sonrakiEsik - seviye.esik : 1}
            etiket="Sonraki seviyeye ilerleme"
          />
          <p className="mt-2 text-sm">
            {seviye.sonrakiEsik ? `Sonraki seviyeye ${seviye.sonrakiEsik - puan} puan kaldı` : "En üst seviyedesin!"}
          </p>
        </div>
      </section>

      {/* Bütün seviyeler, ulaşılmayanlar gri görünür */}
      <section>
        <h2 className="baslik text-2xl">Seviye yolu</h2>
        <ol className="mt-4 grid grid-cols-3 gap-4 text-center text-sm sm:grid-cols-5">
          {seviyeler.map((s) => (
            <li key={s.no} className={s.no > seviye.no ? "opacity-50 grayscale" : ""}>
              <Image src={seviyeGorseli(s.no)} alt="" width={110} height={110} className="mx-auto" />
              <p className="font-semibold">{s.ad}</p>
              <p>{s.esik} puan</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Rozetler, kazanılmayanlar gri görünür ve ilerlemesi yazar */}
      <section>
        <h2 className="baslik text-2xl">Rozetler</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rozetler.map((rozet) => {
            const kazanildi = rozet.users.length > 0;
            const sayi = Math.min(sayilar[rozet.condition], rozet.target); // Hedefi geçen sayıyı hedefte durdurur
            return (
              <li key={rozet.id} className="kart flex items-center gap-4 p-4">
                <Image src={rozetGorseli(rozet.condition)} alt="" width={90} height={90} className={kazanildi ? "" : "opacity-40 grayscale"} />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{rozet.icon} {rozet.name}</p>
                  <p className="mb-2 text-sm">{rozet.description}</p>
                  {kazanildi ? (
                    <p className="text-sm font-semibold text-green-700 dark:text-green-400">Kazanıldı</p>
                  ) : (
                    <>
                      <Ilerleme deger={sayi} hedef={rozet.target} etiket={rozet.name} />
                      <p className="mt-1 text-sm">{sayi} / {rozet.target}</p>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Puan geçmişi */}
      <section>
        <h2 className="baslik text-2xl">Puan geçmişi</h2>
        {gecmis.length === 0 && <p className="mt-4">Henüz puan kazanmadın. İlk filmini kaydet!</p>}
        <ul className="mt-4">
          {gecmis.map((kayit) => (
            <li key={kayit.id} className="satir flex gap-4">
              <span className="min-w-0 flex-1">{kayit.reason}</span>
              <time className="text-sm text-zinc-600 dark:text-zinc-400">
                {kayit.createdAt.toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })}
              </time>
              <span className="font-semibold text-amber-600 dark:text-amber-400">+{kayit.points}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
