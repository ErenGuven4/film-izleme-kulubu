"use client"; // Düğmeye basınca tablo değiştiği için tarayıcıda çalışır

import { useState } from "react"; // Ekranda değişen bilgileri tutar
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
      {/* Üyeleri sırayla listeler, giriş yapan üyenin satırı sarı kenarlı olur */}
      <ol className="mt-4">
        {satirlar.map((satir, sira) => (
          <li key={satir.id} className={`satir flex gap-4 ${satir.id === uyeId ? "border-amber-500 dark:border-amber-500" : ""}`}>
            <span className="w-8 font-bold">{["🥇", "🥈", "🥉"][sira] ?? sira + 1}</span>
            <span className="min-w-0 flex-1 truncate">{satir.ad}{satir.id === uyeId && " (sen)"}</span>
            <span className="font-semibold">{satir.puan} puan</span>
          </li>
        ))}
      </ol>
    </>
  );
}
