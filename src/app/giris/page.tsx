import Link from "next/link"; // Sayfalar arası geçiş bağlantısı
import { redirect } from "next/navigation"; // Başka sayfaya yönlendirir
import HesapFormu from "@/components/HesapFormu"; // Kayıt ve giriş formu
import HesapKarti from "@/components/HesapKarti"; // Görselli çerçeve
import { uyeGetir } from "@/lib/yetki"; // Giriş yapan üyeyi getirir

// Giriş yap sayfası
export default async function Giris() {
  if (await uyeGetir()) redirect("/"); // Zaten giriş yapmışsa ana sayfaya gönderir

  return (
    <HesapKarti baslik="Giriş yap">
      <HesapFormu />
      {/* Kayıt sayfasına götürür */}
      <p className="mt-4 text-sm">
        Hesabın yok mu? <Link href="/kayit" className="underline">Kayıt ol</Link>
      </p>
    </HesapKarti>
  );
}
