"use client"; // Hata mesajını anında gösterdiği için tarayıcıda çalışır

import { useActionState } from "react"; // Server Action'ın sonucunu takip eder
import { girisYap, kayitOl } from "@/actions/hesap"; // Formun göndereceği fonksiyonlar

// Metin kutularının ortak görünümü
const kutu = "w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 dark:border-zinc-700";

// Kayıt ve giriş sayfalarının ortak formu (kayit doğruysa ad alanı da görünür)
export default function HesapFormu({ kayit = false }: { kayit?: boolean }) {
  // hata: sunucudan gelen mesaj, gonder: formu gönderir, bekliyor: cevap bekleniyor mu
  const [hata, gonder, bekliyor] = useActionState(kayit ? kayitOl : girisYap, undefined);

  return (
    <form action={gonder} className="mt-6 space-y-4">
      {/* Ad alanı yalnızca kayıt formunda görünür */}
      {kayit && (
        <label className="block">
          Ad
          <input name="ad" required minLength={2} maxLength={50} autoComplete="name" className={kutu} />
        </label>
      )}
      {/* E-posta alanı */}
      <label className="block">
        E-posta
        <input name="email" type="email" required autoComplete="email" className={kutu} />
      </label>
      {/* Parola alanı */}
      <label className="block">
        Parola
        <input name="parola" type="password" required minLength={8} maxLength={72} autoComplete={kayit ? "new-password" : "current-password"} className={kutu} />
      </label>
      {/* Hata varsa kırmızı yazıyla gösterir */}
      {hata && <p role="alert" className="text-red-600 dark:text-red-400">{hata}</p>}
      {/* Cevap beklenirken düğmeyi kapatır */}
      <button disabled={bekliyor} className="w-full rounded-lg bg-amber-500 py-2 font-semibold text-zinc-950 hover:bg-amber-400 disabled:opacity-50">
        {bekliyor ? "Bekle..." : kayit ? "Kayıt ol" : "Giriş yap"}
      </button>
    </form>
  );
}
