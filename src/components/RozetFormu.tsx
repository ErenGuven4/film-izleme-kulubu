"use client"; // Hata mesajını anında gösterdiği için tarayıcıda çalışır

import { useActionState } from "react"; // Server Action'ın sonucunu takip eder
import { rozetKaydet, rozetSil } from "@/actions/yonetici"; // Formun göndereceği fonksiyonlar
import FormDugmeleri from "@/components/FormDugmeleri"; // Kaydet ve sil düğmeleri
import type { Badge } from "@/generated/prisma/client"; // Rozet tipi
import { kosulAdlari } from "@/lib/kosullar"; // Koşulların Türkçe adları

// Rozet ekleme ve düzenleme formu (rozet verilirse düzenler, verilmezse ekler)
export default function RozetFormu({ rozet }: { rozet?: Badge }) {
  const [hata, gonder, bekliyor] = useActionState(rozetKaydet, undefined);

  return (
    <form action={gonder} className="grid gap-3 py-3 sm:grid-cols-2">
      {/* Düzenlenen rozetin numarası, ekranda görünmez */}
      {rozet && <input type="hidden" name="id" value={rozet.id} />}
      <label>Ad<input name="name" required minLength={2} maxLength={50} defaultValue={rozet?.name} className="kutu" /></label>
      <label>Simge (emoji)<input name="icon" required maxLength={10} defaultValue={rozet?.icon} className="kutu" /></label>
      <label className="sm:col-span-2">Açıklama<input name="description" required minLength={2} maxLength={200} defaultValue={rozet?.description} className="kutu" /></label>
      <label>
        Koşul
        <select name="condition" defaultValue={rozet?.condition} className="kutu">
          {/* Her koşul için bir seçenek oluşturur */}
          {Object.entries(kosulAdlari).map(([kod, ad]) => <option key={kod} value={kod}>{ad}</option>)}
        </select>
      </label>
      <label>Hedef<input name="target" type="number" required min={1} max={1000} defaultValue={rozet?.target ?? 1} className="kutu" /></label>
      <FormDugmeleri hata={hata} bekliyor={bekliyor} sil={rozet && rozetSil} />
    </form>
  );
}
