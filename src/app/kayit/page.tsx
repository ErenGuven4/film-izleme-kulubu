import Link from "next/link"; // Sayfalar arası geçiş bağlantısı
import { redirect } from "next/navigation"; // Başka sayfaya yönlendirir
import HesapFormu from "@/components/HesapFormu"; // Kayıt ve giriş formu
import HesapKarti from "@/components/HesapKarti"; // Görselli çerçeve
import { uyeGetir } from "@/lib/yetki"; // Giriş yapan üyeyi getirir

// Kayıt ol sayfası
export default async function Kayit() {
  if (await uyeGetir()) redirect("/"); // Zaten giriş yapmışsa ana sayfaya gönderir

  return (
    <HesapKarti baslik="Kayıt ol">
      <HesapFormu kayit />
      {/* Giriş sayfasına götürür */}
      <p className="mt-4 text-sm">
        Hesabın var mı? <Link href="/giris" className="underline">Giriş yap</Link>
      </p>
    </HesapKarti>
  );
}
