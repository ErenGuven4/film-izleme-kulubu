"use client"; // Silmeden önce onay sorduğu için tarayıcıda çalışır

// Rozet ve görev formlarının altındaki hata mesajı ve düğmeler
export default function FormDugmeleri({ hata, bekliyor, sil }: {
  hata?: string; // Sunucudan gelen hata mesajı
  bekliyor: boolean; // Sunucudan cevap bekleniyor mu
  sil?: (form: FormData) => Promise<void>; // Silme fonksiyonu (yalnızca düzenlemede gelir)
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
      {/* Kaydet düğmesi, cevap beklenirken kapanır */}
      <button disabled={bekliyor} className="rounded-lg bg-amber-500 px-4 py-2 font-semibold text-zinc-950 hover:bg-amber-400 disabled:opacity-50">
        {sil ? "Kaydet" : "Ekle"}
      </button>
      {/* Sil düğmesi: önce onay sorar, "iptal" denirse silmez */}
      {sil && (
        <button
          formAction={sil}
          formNoValidate
          onClick={(olay) => { if (!confirm("Silinsin mi?")) olay.preventDefault(); }}
          className="rounded-lg border border-red-600 px-4 py-2 text-red-600 dark:border-red-400 dark:text-red-400"
        >
          Sil
        </button>
      )}
      {/* Hata varsa kırmızı yazıyla gösterir */}
      {hata && <p role="alert" className="text-red-600 dark:text-red-400">{hata}</p>}
    </div>
  );
}
