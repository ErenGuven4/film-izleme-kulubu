"use client"; // Düğmeyle kapandığı için tarayıcıda çalışır

import Image from "next/image"; // Görsel bileşeni
import { useState } from "react"; // Ekranda değişen bilgileri tutar
import { rozetGorseli, seviyeGorseli } from "@/lib/gorseller"; // Görsellerin adresleri
import type { Kazanc } from "@/lib/oyun"; // Kazanılanların tipi

// Puan, görev, rozet ve seviye kazanınca çıkan bildirim (kazanc: Server Action'ın sonucu)
export default function Bildirim({ kazanc }: { kazanc?: Kazanc }) {
  const [kapatilan, setKapatilan] = useState<Kazanc>(); // Kullanıcının kapattığı bildirim
  const acik = kazanc && kazanc !== kapatilan; // Yeni kazanç gelince tekrar açılır

  return (
    // role="status": ekran okuyucu bildirimi sesli okur
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-4 z-20 flex justify-center">
      {acik && (
        <div className="kart gel pointer-events-auto w-full max-w-sm border-amber-500 p-6 text-center shadow-2xl dark:border-amber-500">
          {/* Seviye atlandıysa büyük görsel */}
          {kazanc.seviye && (
            <>
              <Image src={seviyeGorseli(kazanc.seviye.no)} alt="" width={140} height={140} className="mx-auto" />
              <p className="baslik mt-2 text-2xl">Seviye atladın!</p>
              <p>{kazanc.seviye.no}. seviye: {kazanc.seviye.ad}</p>
            </>
          )}
          {/* Kazanılan toplam puan */}
          <p className="baslik my-2 text-4xl text-amber-600 dark:text-amber-400">+{kazanc.puan} puan</p>
          {/* Tamamlanan görevler */}
          {kazanc.gorevler.map((ad) => <p key={ad}>✅ Görev tamamlandı: {ad}</p>)}
          {/* Kazanılan rozetler yan yana dizilir */}
          <div className="flex flex-wrap justify-center gap-4">
            {kazanc.rozetler.map((rozet) => (
              <div key={rozet.name} className="mt-3">
                <Image src={rozetGorseli(rozet.condition)} alt="" width={84} height={84} className="mx-auto" />
                <p className="text-sm font-semibold">Yeni rozet: {rozet.name}</p>
              </div>
            ))}
          </div>
          {/* Bildirimi kapatır (type="button": içinde bulunduğu formu göndermez) */}
          <button type="button" onClick={() => setKapatilan(kazanc)} className="mt-4 rounded-lg bg-amber-500 px-6 py-2 font-semibold text-zinc-950 hover:bg-amber-400">
            Tamam
          </button>
        </div>
      )}
    </div>
  );
}
