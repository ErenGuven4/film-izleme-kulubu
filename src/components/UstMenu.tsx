import Link from "next/link"; // Sayfalar arası geçiş bağlantısı
import { cikisYap } from "@/actions/hesap"; // Çıkış fonksiyonu
import { uyeGetir } from "@/lib/yetki"; // Giriş yapan üyeyi getirir

// Bütün sayfaların üstünde görünen menü
export default async function UstMenu() {
  const uye = await uyeGetir(); // Giriş yapılmamışsa null olur

  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-4 py-3">
        {/* Ana sayfa bağlantısı, mr-auto diğerlerini sağa iter */}
        <Link href="/" className="mr-auto font-bold">🎬 Film Kulübü</Link>
        {uye ? (
          <>
            <Link href="/liderlik">Liderlik</Link>
            {/* Yönetici bağlantısını yalnızca yöneticiler görür */}
            {uye.role === "ADMIN" && <Link href="/yonetici">Yönetici</Link>}
            <span>{uye.name}</span>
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
