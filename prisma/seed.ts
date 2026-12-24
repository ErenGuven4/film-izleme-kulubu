import "dotenv/config"; // .env dosyasındaki veritabanı adresini okur
import { hash } from "bcryptjs"; // Parolayı hash'ler (okunamaz hale getirir)
import { prisma } from "../src/lib/prisma"; // Veritabanı bağlantısı

// Örnek filmler: [ad, yıl, tür]
const filmler: [string, number, string][] = [
  ["Yedi Samuray", 1954, "Aksiyon"],
  ["Mad Max: Fury Road", 2015, "Aksiyon"],
  ["Kara Şövalye", 2008, "Aksiyon"],
  ["Gladyatör", 2000, "Aksiyon"],
  ["Matrix", 1999, "Bilim Kurgu"],
  ["2001: Bir Uzay Destanı", 1968, "Bilim Kurgu"],
  ["Yıldızlararası", 2014, "Bilim Kurgu"],
  ["Başlangıç", 2010, "Bilim Kurgu"],
  ["Geleceğe Dönüş", 1985, "Bilim Kurgu"],
  ["Blade Runner", 1982, "Bilim Kurgu"],
  ["Ruhların Kaçışı", 2001, "Animasyon"],
  ["Aslan Kral", 1994, "Animasyon"],
  ["Oyuncak Hikayesi", 1995, "Animasyon"],
  ["Yukarı Bak", 2009, "Animasyon"],
  ["Ters Yüz", 2015, "Animasyon"],
  ["Hababam Sınıfı", 1975, "Komedi"],
  ["Tosun Paşa", 1976, "Komedi"],
  ["Modern Zamanlar", 1936, "Komedi"],
  ["G.O.R.A.", 2004, "Komedi"],
  ["Büyük Budapeşte Oteli", 2014, "Komedi"],
  ["Truman Show", 1998, "Komedi"],
  ["Esaretin Bedeli", 1994, "Dram"],
  ["Forrest Gump", 1994, "Dram"],
  ["Babam ve Oğlum", 2005, "Dram"],
  ["Selvi Boylum Al Yazmalım", 1977, "Dram"],
  ["Kış Uykusu", 2014, "Dram"],
  ["12 Öfkeli Adam", 1957, "Dram"],
  ["Whiplash", 2014, "Dram"],
  ["Baba", 1972, "Suç"],
  ["Ucuz Roman", 1994, "Suç"],
  ["Yedi", 1995, "Suç"],
  ["Sıkı Dostlar", 1990, "Suç"],
  ["Bir Zamanlar Anadolu'da", 2011, "Suç"],
  ["Sapık", 1960, "Korku"],
  ["Cinnet", 1980, "Korku"],
  ["Yaratık", 1979, "Korku"],
  ["Kapan", 2017, "Korku"],
  ["Yüzüklerin Efendisi: Yüzük Kardeşliği", 2001, "Fantastik"],
  ["Pan'ın Labirenti", 2006, "Fantastik"],
  ["Harry Potter ve Felsefe Taşı", 2001, "Fantastik"],
];

// Rozetler: condition sayısı target değerine ulaşınca kazanılır
const rozetler = [
  { name: "İlk Film", description: "1 film izle", icon: "🎬", condition: "FILM_COUNT", target: 1 },
  { name: "Eleştirmen", description: "10 yorum yaz", icon: "✍️", condition: "REVIEW_COUNT", target: 10 },
  { name: "Tür Kâşifi", description: "5 farklı türde film izle", icon: "🧭", condition: "GENRE_COUNT", target: 5 },
  { name: "Zaman Yolcusu", description: "1980 öncesi 3 film izle", icon: "⏳", condition: "OLD_FILM_COUNT", target: 3 },
  { name: "Kulüp Sadığı", description: "4 görev tamamla", icon: "🏅", condition: "QUEST_COUNT", target: 4 },
] as const; // as const: koşul adlarının şemadakilerle aynı olmasını denetler

// Yönetici parolası herkese açık kodda durmaz, .env dosyasından gelir
const yoneticiParola = process.env.YONETICI_PAROLA ?? "";
if (yoneticiParola.length < 8) throw new Error(".env dosyasına en az 8 karakterlik YONETICI_PAROLA yaz");

// Demo hesapları (yalnızca tanıtım için, gerçek kişilere ait değil)
const hesaplar = [
  { name: "Demo Oyuncu", email: "oyuncu@example.com", parola: "Oyuncu123!", role: "PLAYER" },
  { name: "Demo Yönetici", email: "yonetici@example.com", parola: yoneticiParola, role: "ADMIN" },
] as const;

// Bütün örnek veriyi ekler
async function main() {
  // Filmleri ekler, zaten varsa atlar
  await prisma.film.createMany({
    data: filmler.map(([title, year, genre]) => ({ title, year, genre })),
    skipDuplicates: true,
  });

  // Rozetleri ekler, zaten varsa atlar
  await prisma.badge.createMany({ data: [...rozetler], skipDuplicates: true });

  // Demo hesaplarını ekler, zaten varsa parolasını yeniler
  for (const { parola, ...hesap } of hesaplar) {
    const passwordHash = await hash(parola, 10); // Parolayı hash'ler
    await prisma.user.upsert({
      where: { email: hesap.email }, // Bu e-posta var mı diye bakar
      update: { passwordHash }, // Varsa yalnızca parolasını değiştirir
      create: { ...hesap, passwordHash }, // Yoksa hesabı ekler
    });
  }

  // Hiç görev yoksa örnek görevleri ekler
  if ((await prisma.quest.count()) === 0) {
    // Haftanın filmini bulur
    const film = await prisma.film.findFirstOrThrow({ where: { title: "Baba" } });
    const startsAt = new Date(); // Görevler şimdi başlar
    const endsAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 gün sonra biter

    await prisma.quest.createMany({
      data: [
        { title: "Haftanın filmi: Baba", startsAt, endsAt, reward: 50, filmId: film.id }, // Tek bir filme bağlı görev
        { title: "2 komedi filmi izle", startsAt, endsAt, reward: 40, target: 2, genre: "Komedi" }, // Bir türe bağlı görev
      ],
    });
  }
}

// Betiği çalıştırır, bitince veritabanı bağlantısını kapatır
main().finally(() => prisma.$disconnect());
