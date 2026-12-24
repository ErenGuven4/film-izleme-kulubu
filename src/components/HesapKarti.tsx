import Image from "next/image"; // Görsel bileşeni

// Giriş ve kayıt sayfalarının ortak görünümü: solda sinema görseli, sağda form (children)
export default function HesapKarti({ baslik, children }: { baslik: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      {/* Küçük ekranda görsel üstte, büyük ekranda solda durur */}
      <div className="kart grid md:grid-cols-2">
        <Image src="/gorseller/sinema.svg" alt="" width={1200} height={520} preload className="h-40 w-full object-cover md:h-full" />
        <div className="p-6 sm:p-10">
          <h1 className="baslik text-3xl">{baslik}</h1>
          {children}
        </div>
      </div>
    </main>
  );
}
