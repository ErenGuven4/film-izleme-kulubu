// Ana sayfa
export default function Home() {
  return (
    // İçeriği ortalar ve genişliğini sınırlar
    <main className="mx-auto max-w-2xl px-4 py-24 text-center">
      {/* Sayfa başlığı: büyük ekranda daha büyük görünür */}
      <h1 className="text-3xl font-bold sm:text-5xl">🎬 Film İzleme Kulübü</h1>
      {/* Kısa tanıtım yazısı */}
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        Film izle, yorum yaz, puan ve rozet kazan.
      </p>
    </main>
  );
}
