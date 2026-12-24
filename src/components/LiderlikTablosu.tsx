"use client"; // Düğmeye basınca tablo değiştiği için tarayıcıda çalışır

import Image from "next/image"; // Görsel bileşeni
import { useState } from "react"; // Ekranda değişen bilgileri tutar
import { seviyeGorseli } from "@/lib/gorseller"; // Seviye görselinin adresi
import type { Aralik, Satir } from "@/lib/liderlik"; // Aralık ve satır tipleri

// Liderlik tablosu (ilk: haftalık sıralama, uyeId: giriş yapan üyenin numarası)
export default function LiderlikTablosu({ ilk, uyeId }: { ilk: Satir[]; uyeId: number }) {
  const [aralik, setAralik] = useState<Aralik>("hafta"); // Seçili zaman aralığı
  const [satirlar, setSatirlar] = useState(ilk); // Tablodaki satırlar
  const [hata, setHata] = useState(false); // Yükleme başarısız oldu mu

  // Düğmeye basılınca yeni sıralamayı Route Handler'dan ister
  async function degistir(yeni: Aralik) {
    const cevap = await fetch(`/api/liderlik?aralik=${yeni}`).catch(() => null); // Bağlantı koparsa null olur
    setHata(!cevap?.ok);
    if (!cevap?.ok) return; // Hata varsa eski tablo kalır
    setSatirlar(await cevap.json());
    setAralik(yeni);
  }

  return (
    <>
      {/* Zaman aralığı düğmeleri, seçili olan sarı görünür */}
      <div className="mt-6 flex gap-2">
        {([["hafta", "Bu hafta"], ["tum", "Tüm zamanlar"]] as const).map(([kod, ad]) => (
          <button
            key={kod}
            type="button"
            onClick={() => degistir(kod)}
            aria-pressed={aralik === kod}
            className="rounded-lg border border-zinc-300 px-4 py-2 aria-pressed:border-amber-500 aria-pressed:bg-amber-500 aria-pressed:font-semibold aria-pressed:text-zinc-950 dark:border-zinc-700"
          >
            {ad}
          </button>
        ))}
      </div>
      {/* Yükleme başarısızsa uyarı gösterir */}
      {hata && <p role="alert" className="mt-4 text-red-600 dark:text-red-400">Sıralama yüklenemedi, tekrar dene.</p>}
      {/* Hiç puan yoksa bilgi yazısı gösterir */}
      {satirlar.length === 0 && <p className="mt-6">Henüz puan kazanan yok.</p>}
      {/* İlk üç üye kürsüde büyük görselle durur */}
      <ol className="mt-6 grid grid-cols-3 gap-2 text-center sm:gap-4">
        {satirlar.slice(0, 3).map((satir, sira) => (
          <li key={satir.id} className={`kart p-3 sm:p-5 ${satir.id === uyeId ? "border-amber-500 dark:border-amber-500" : ""}`}>
            <p><span className="text-3xl">{["🥇", "🥈", "🥉"][sira]}</span>{satir.id === uyeId && " Sen"}</p>
            <Image src={seviyeGorseli(satir.seviye)} alt={`Seviye ${satir.seviye}`} width={110} height={110} className="mx-auto my-2" />
            <p className="truncate font-semibold">{satir.ad}</p>
            <p className="font-bold text-amber-600 dark:text-amber-400">{satir.puan} puan</p>
          </li>
        ))}
      </ol>
      {/* Diğer üyeleri 4. sıradan başlayarak listeler, giriş yapan üyenin satırı sarı kenarlı olur */}
      <ol start={4} className="mt-4">
        {satirlar.slice(3).map((satir, sira) => (
          <li key={satir.id} className={`satir flex items-center gap-3 ${satir.id === uyeId ? "border-amber-500 dark:border-amber-500" : ""}`}>
            <span className="w-7 text-center text-xl font-bold">{sira + 4}</span>
            {/* Üyenin seviye görseli */}
            <Image src={seviyeGorseli(satir.seviye)} alt={`Seviye ${satir.seviye}`} width={44} height={44} />
            <span className="min-w-0 flex-1 truncate">{satir.ad}{satir.id === uyeId && " (sen)"}</span>
            <span className="font-semibold">{satir.puan} puan</span>
          </li>
        ))}
      </ol>
    </>
  );
}
