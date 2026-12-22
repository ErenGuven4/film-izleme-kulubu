import { yoneticiGerekli } from "@/lib/yetki"; // Yönetici kontrolü

// Yönetici paneli
export default async function Yonetici() {
  await yoneticiGerekli(); // Yönetici olmayanı sayfadan çıkarır

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-2xl font-bold">Yönetici paneli</h1>
      {/* Rozet ve görev yönetimi sonraki adımda buraya gelecek */}
      <p className="mt-4">Rozet ve görev yönetimi yakında burada.</p>
    </main>
  );
}
