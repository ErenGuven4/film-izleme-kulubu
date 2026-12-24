import Link from "next/link"; // Sayfalar arası geçiş bağlantısı
import { cikisYap } from "@/actions/hesap"; // Çıkış fonksiyonu
import { uyeGetir } from "@/lib/yetki"; // Giriş yapan üyeyi getirir

// Bütün sayfaların üstünde görünen menü
export default async function UstMenu() {
  const uye = await uyeGetir(); // Giriş yapılmamışsa null olur

  return (
    // sticky: sayfa kaydırılınca menü üstte kalır
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        {/* Ana sayfa bağlantısı, mr-auto diğerlerini sağa iter */}
        <Link href="/" className="baslik mr-auto text-lg">🎬 Film Kulübü</Link>
        {uye ? (
          <>
            <Link href="/filmler">Filmler</Link>
            <Link href="/gorevler">Görevler</Link>
            <Link href="/liderlik">Liderlik</Link>
            {/* Yönetici bağlantısını yalnızca yöneticiler görür */}
            {uye.role === "ADMIN" && <Link href="/yonetici">Yönetici</Link>}
            {/* Üyenin adı profil sayfasını açar */}
            <Link href="/profil" className="font-semibold">{uye.name}</Link>
            {/* Çıkış düğmesi */}
            <form action={cikisYap}>
              <button className="cursor-pointer underline">Çıkış</button>
            </form>
          </>
        ) : (
          <>
            {/* Giriş yapmayanların gördüğü bağlantılar */}
            <Link href="/giris">Giriş</Link>
            <Link href="/kayit">Kayıt ol</Link>
          </>
        )}
      </nav>
    </header>
  );
}
