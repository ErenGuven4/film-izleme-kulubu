# 🎬 Film İzleme Kulübü

Web Programlama dersi final projesi. Film izlemeyi puan, seviye ve rozetlerle daha eğlenceli hale getiren bir kulüp uygulaması.

- **Canlı adres:** https://film-izleme-kulubu.vercel.app
- **Demo oyuncu hesabı:** `oyuncu@example.com` / `Oyuncu123!`
- **Demo yönetici hesabı:** `yonetici@example.com` (depo herkese açık olduğu için parolası öğretim elemanına ayrıca iletilir)

## Amaç ve hedef kullanıcı

Uygulama, film izlemeyi seven üniversite öğrencileri için. Üyeler izledikleri filmleri kaydeder, yorum yazar ve yöneticinin eklediği görevlere katılır. Yaptıkları her eylem puan kazandırır; puanlarla seviye atlar, koşulları sağlayınca rozet kazanır ve liderlik tablosunda yarışırlar.

## Kurulum ve yerelde çalıştırma

Gerekenler: Node.js ve bir PostgreSQL veritabanı (örneğin ücretsiz [Neon](https://neon.tech)).

1. Projeyi indir ve paketleri kur:

   ```bash
   git clone https://github.com/ErenGuven4/film-izleme-kulubu.git
   cd film-izleme-kulubu
   npm install
   ```

2. `.env.example` dosyasını `.env` adıyla kopyala ve içini doldur:

   ```bash
   cp .env.example .env
   ```

   | Değişken | Açıklama |
   |---|---|
   | `DATABASE_URL` | PostgreSQL veritabanının adresi |
   | `AUTH_SECRET` | Oturumları imzalayan gizli anahtar (`openssl rand -base64 32` ile üretilir) |
   | `YONETICI_PAROLA` | Demo yönetici hesabının parolası (en az 8 karakter), `db seed` komutu kullanır |

3. Tabloları oluştur ve örnek veriyi yükle:

   ```bash
   npx prisma migrate deploy
   npx prisma db seed
   ```

4. Uygulamayı başlat ve [http://localhost:3000](http://localhost:3000) adresini aç:

   ```bash
   npm run dev
   ```

## ER diyagramı

```mermaid
erDiagram
    User ||--o{ Watch : "izler"
    Film ||--o{ Watch : "izlenir"
    User ||--o{ PointLog : "puan kazanır"
    User ||--o{ UserBadge : "rozet kazanır"
    Badge ||--o{ UserBadge : "verilir"
    User ||--o{ UserQuest : "görev tamamlar"
    Quest ||--o{ UserQuest : "tamamlanır"
    Film |o--o{ Quest : "bağlanır"

    User {
        Int id PK
        String name
        String email UK
        String passwordHash
        Role role
        DateTime createdAt
    }
    Film {
        Int id PK
        String title
        Int year
        String genre
    }
    Watch {
        Int id PK
        Int userId FK
        Int filmId FK
        String review "boş olabilir"
        DateTime createdAt
    }
    PointLog {
        Int id PK
        Int userId FK
        Int points
        String reason
        DateTime createdAt
    }
    Badge {
        Int id PK
        String name UK
        String description
        String icon
        BadgeCondition condition
        Int target
    }
    UserBadge {
        Int userId PK, FK
        Int badgeId PK, FK
        DateTime earnedAt
    }
    Quest {
        Int id PK
        String title
        DateTime startsAt
        DateTime endsAt
        Int target
        Int reward
        String genre "boş olabilir"
        Int filmId FK "boş olabilir"
    }
    UserQuest {
        Int userId PK, FK
        Int questId PK, FK
        DateTime completedAt
    }
```

`Watch` tablosunda `userId` ve `filmId` birlikte, `Film` tablosunda `title` ve `year` birlikte benzersizdir.

## Oyunlaştırma kuralları

Bütün hesaplamalar sunucuda yapılır. Tarayıcı yalnızca yapılan eylemi gönderir, kaç puan kazanıldığına sunucu karar verir.

### Eylem → puan

| Eylem | Puan |
|---|---|
| Film izleme kaydı | 20 |
| İzlenen filme en az 200 karakterlik yorum yazma | 30 |
| Görev tamamlama | Yönetici belirler (haftanın filmi: 50) |

- Günde en fazla 2 film kaydedilebilir.
- Aynı film ikinci kez puan getirmez, her filme bir yorum yazılabilir.

### Seviye eşikleri

| Seviye | Ad | Gereken toplam puan |
|---|---|---|
| 1 | Figüran | 0 |
| 2 | Yardımcı Oyuncu | 100 |
| 3 | Başrol | 300 |
| 4 | Yönetmen | 600 |
| 5 | Efsane | 1000 |

### Rozet → koşul

| Rozet | Koşul |
|---|---|
| 🎬 İlk Film | 1 film izle |
| ✍️ Eleştirmen | 10 yorum yaz |
| 🧭 Tür Kâşifi | 5 farklı türde film izle |
| ⏳ Zaman Yolcusu | 1980 öncesi 3 film izle |
| 🏅 Kulüp Sadığı | 4 görev tamamla |

Bunlar başlangıç rozetleridir, yönetici panelden rozet ekleyebilir veya değiştirebilir.

### Seçilen ögeler

- **Zorunlu:** puan, seviye, rozet, liderlik tablosu (bu hafta ve tüm zamanlar)
- **Seçmeli:** süreli görevler, ilerleme çubuğu, anlık bildirim

## Ekran görüntüleri

Görüntülerdeki üyeler örnek veridir.

### Masaüstü

| Sayfa | Açık tema | Koyu tema |
|---|---|---|
| Ana sayfa | <img src="docs/ekran/anasayfa-masaustu-acik.jpg" alt="Açık tema" width="400"> | <img src="docs/ekran/anasayfa-masaustu-koyu.jpg" alt="Koyu tema" width="400"> |
| Filmler | <img src="docs/ekran/filmler-masaustu-acik.jpg" alt="Açık tema" width="400"> | <img src="docs/ekran/filmler-masaustu-koyu.jpg" alt="Koyu tema" width="400"> |
| Profil | <img src="docs/ekran/profil-masaustu-acik.jpg" alt="Açık tema" width="400"> | <img src="docs/ekran/profil-masaustu-koyu.jpg" alt="Koyu tema" width="400"> |
| Liderlik tablosu | <img src="docs/ekran/liderlik-masaustu-acik.jpg" alt="Açık tema" width="400"> | <img src="docs/ekran/liderlik-masaustu-koyu.jpg" alt="Koyu tema" width="400"> |

### Mobil

| Sayfa | Açık tema | Koyu tema |
|---|---|---|
| Ana sayfa | <img src="docs/ekran/anasayfa-mobil-acik.jpg" alt="Açık tema" width="200"> | <img src="docs/ekran/anasayfa-mobil-koyu.jpg" alt="Koyu tema" width="200"> |
| Filmler | <img src="docs/ekran/filmler-mobil-acik.jpg" alt="Açık tema" width="200"> | <img src="docs/ekran/filmler-mobil-koyu.jpg" alt="Koyu tema" width="200"> |
| Profil | <img src="docs/ekran/profil-mobil-acik.jpg" alt="Açık tema" width="200"> | <img src="docs/ekran/profil-mobil-koyu.jpg" alt="Koyu tema" width="200"> |
| Liderlik tablosu | <img src="docs/ekran/liderlik-mobil-acik.jpg" alt="Açık tema" width="200"> | <img src="docs/ekran/liderlik-mobil-koyu.jpg" alt="Koyu tema" width="200"> |

## Kim neyi geliştirdi

| Eren Güven | Melih Atahan Akgün |
|---|---|
| Kayıt ve giriş, roller ve yetki kontrolü | Canlı adreste deneme |
| Yönetici paneli (rozet ve görev yönetimi) | |
| Film listesi, izleme kaydı ve yorum | |
| Puan, seviye, rozet ve görev hesabı | |
| Liderlik tablosu ve Route Handler | |
| Profil, ilerleme çubuğu ve anlık bildirim | |
| Yayına alma, README ve ekran görüntüleri | |

Veritabanı şeması, seed verisi ve sunum ortak bölümdür.

## Kullanılan araçlar

### Şablon ve kütüphaneler

| Araç | Ne için kullanıldı |
|---|---|
| create-next-app | Projenin başlangıç şablonu |
| Next.js, React, TypeScript | Uygulamanın kendisi |
| Tailwind CSS | Tasarım, responsive görünüm ve koyu tema |
| Prisma | Veritabanı tabloları, migration ve sorgular |
| Auth.js (NextAuth) | Giriş ve oturum |
| bcryptjs | Parolaları hash'lemek |
| Zod | Form ve API girdilerini sunucuda doğrulamak |
| Limelight (Google Fonts) | Başlıkların yazı tipi |

### Yapay zekâ kullanımı

Bu projede yapay zekâ aracı olarak **Claude Code** kullanıldı. Yararlanılan yerler:

- Proje önerisi, oyunlaştırma kuralları ve veritabanı şemasının hazırlanması
- Proje kurulumu, seed betiği, kayıt ve giriş, yönetici paneli, liderlik tablosu, film kaydı ve yorum, puan, seviye, rozet ve görev hesabı, profil ve bildirim kodlarının yazılması ve denenmesi
- `public/gorseller` klasöründeki seviye, rozet, tür ve sinema çizimlerinin (SVG) hazırlanması
- README'deki ekran görüntülerinin çekilmesi
- Kod içindeki açıklama satırları, commit açıklamaları ve bu README

Konu seçimi, kapsam ve iş bölümü kararları grup üyelerine aittir.
