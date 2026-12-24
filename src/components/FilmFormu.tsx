"use client"; // Bildirimi ve karakter sayısını anında gösterdiği için tarayıcıda çalışır

import { useActionState, useState } from "react"; // Sonucu ve yazılan yorumu takip eder
import { filmIzle, yorumYaz } from "@/actions/film"; // Formun göndereceği fonksiyonlar
import Bildirim from "@/components/Bildirim"; // Kazanılanları gösterir

// Film kartının altı: önce "İzledim" düğmesi, izlenince yorum formu, yorumlanınca yorumun kendisi
export default function FilmFormu({ filmId, izlendi, yorum, hakVar }: {
  filmId: number;
  izlendi: boolean; // Üye bu filmi kaydetti mi
  yorum?: string | null; // Üyenin yorumu
  hakVar: boolean; // Bugün film kaydetme hakkı kaldı mı
}) {
  const [sonuc, gonder, bekliyor] = useActionState(izlendi ? yorumYaz : filmIzle, undefined);
  const [metin, setMetin] = useState(""); // Yazılmakta olan yorum

  return (
    <>
      {yorum ? (
        // Yorum tıklanınca açılır
        <details className="text-sm">
          <summary className="cursor-pointer font-semibold text-green-700 dark:text-green-400">✅ İzledin ve yorumladın</summary>
          <p className="mt-2 break-words whitespace-pre-line">{yorum}</p>
        </details>
      ) : (
        <form action={gonder} className="space-y-3">
          <input type="hidden" name="filmId" value={filmId} />
          {/* Yorum alanı film izlendikten sonra görünür */}
          {izlendi && (
            <label className="block text-sm">
              ✅ İzledin. Yorumunu yaz ({metin.trim().length} / 200)
              <textarea name="yorum" required maxLength={2000} rows={4} value={metin} onChange={(olay) => setMetin(olay.target.value)} className="kutu mt-1" />
            </label>
          )}
          {/* Hak bittiyse ya da yorum kısaysa düğme kapalıdır */}
          <button
            disabled={bekliyor || (izlendi ? metin.trim().length < 200 : !hakVar)}
            className="w-full rounded-lg bg-amber-500 py-2 font-semibold text-zinc-950 hover:bg-amber-400 disabled:opacity-50"
          >
            {izlendi ? "Yorumu gönder (+30)" : "İzledim (+20)"}
          </button>
          {/* Hata varsa kırmızı yazıyla gösterir */}
          {sonuc?.hata && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{sonuc.hata}</p>}
        </form>
      )}
      {/* Puan, görev, rozet ve seviye bildirimi */}
      <Bildirim kazanc={sonuc?.kazanc} />
    </>
  );
}
