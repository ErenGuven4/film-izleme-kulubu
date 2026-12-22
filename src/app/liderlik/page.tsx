import LiderlikTablosu from "@/components/LiderlikTablosu"; // Tablo ve aralık düğmeleri
import { liderlikGetir } from "@/lib/liderlik"; // Sıralamayı hesaplar
import { uyeGerekli } from "@/lib/yetki"; // Giriş kontrolü

// Liderlik tablosu sayfası
export default async function Liderlik() {
  const uye = await uyeGerekli(); // Giriş yapmayanı giriş sayfasına gönderir

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-bold">Liderlik tablosu</h1>
      {/* Sayfa haftalık sıralamayla açılır */}
      <LiderlikTablosu ilk={await liderlikGetir("hafta")} uyeId={uye.id} />
    </main>
  );
}
