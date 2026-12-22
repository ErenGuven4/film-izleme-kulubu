"use client"; // Hata mesajını anında gösterdiği için tarayıcıda çalışır

import { useActionState } from "react"; // Server Action'ın sonucunu takip eder
import { gorevKaydet, gorevSil } from "@/actions/yonetici"; // Formun göndereceği fonksiyonlar
import FormDugmeleri from "@/components/FormDugmeleri"; // Kaydet ve sil düğmeleri
import type { Film, Quest } from "@/generated/prisma/client"; // Film ve görev tipleri

// Tarihi, tarih kutusunun istediği YYYY-AA-GG biçimine çevirir (Türkiye saatiyle)
const gun = (tarih?: Date) => tarih?.toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });

// Görev ekleme ve düzenleme formu (gorev verilirse düzenler, verilmezse ekler)
export default function GorevFormu({ gorev, filmler }: { gorev?: Quest; filmler: Film[] }) {
  const [hata, gonder, bekliyor] = useActionState(gorevKaydet, undefined);
  const turler = [...new Set(filmler.map((film) => film.genre))]; // Filmlerdeki türleri tekrarsız listeler

  return (
    <form action={gonder} className="grid gap-3 py-3 sm:grid-cols-2">
      {/* Düzenlenen görevin numarası, ekranda görünmez */}
      {gorev && <input type="hidden" name="id" value={gorev.id} />}
      <label className="sm:col-span-2">Görev adı<input name="title" required minLength={2} maxLength={100} defaultValue={gorev?.title} className="kutu" /></label>
      <label>Başlangıç<input name="startsAt" type="date" required defaultValue={gun(gorev?.startsAt)} className="kutu" /></label>
      <label>Bitiş<input name="endsAt" type="date" required defaultValue={gun(gorev?.endsAt)} className="kutu" /></label>
      <label>İzlenecek film sayısı<input name="target" type="number" required min={1} max={1000} defaultValue={gorev?.target ?? 1} className="kutu" /></label>
      <label>Ödül puanı<input name="reward" type="number" required min={1} max={1000} defaultValue={gorev?.reward ?? 50} className="kutu" /></label>
      <label>
        Tür
        <select name="genre" defaultValue={gorev?.genre ?? ""} className="kutu">
          <option value="">Fark etmez</option>
          {/* Her tür için bir seçenek oluşturur */}
          {turler.map((tur) => <option key={tur}>{tur}</option>)}
        </select>
      </label>
      <label>
        Film
        <select name="filmId" defaultValue={gorev?.filmId ?? ""} className="kutu">
          <option value="">Fark etmez</option>
          {/* Her film için bir seçenek oluşturur */}
          {filmler.map((film) => <option key={film.id} value={film.id}>{film.title} ({film.year})</option>)}
        </select>
      </label>
      <FormDugmeleri hata={hata} bekliyor={bekliyor} sil={gorev && gorevSil} />
    </form>
  );
}
