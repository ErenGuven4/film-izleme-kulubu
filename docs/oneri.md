# Film İzleme Kulübü: Proje Önerisi

**Grup üyeleri:** Eren Güven, Melih Atahan Akgün

## Amaç ve hedef kullanıcı

Film izlemeyi seven üniversite öğrencileri için bir kulüp uygulaması. Üyeler izledikleri filmleri kaydeder, yorum yazar ve kulübün görevlerine katılır. Uygulama bu eylemleri puan, seviye ve rozetle ödüllendirir.

## Seçilen oyunlaştırma ögeleri

- **Zorunlu:** puan, seviye, rozet, liderlik tablosu (haftalık ve tüm zamanlar)
- **Seçmeli:** görevler, ilerleme çubuğu, anlık bildirim

## Puan kuralları

| Eylem | Puan |
|---|---|
| Film izleme kaydı | 20 |
| İzlenen filme en az 200 karakterlik yorum | 30 |
| Görev tamamlama | Yönetici belirler (haftanın filmi: 50) |

- Günde en fazla 2 film kaydedilir.
- Aynı film ikinci kez puan getirmez, her filme bir yorum yazılır.
- Bütün puanları sunucu hesaplar.

## Seviyeler

| Seviye | Ad | Gereken toplam puan |
|---|---|---|
| 1 | Figüran | 0 |
| 2 | Yardımcı Oyuncu | 100 |
| 3 | Başrol | 300 |
| 4 | Yönetmen | 600 |
| 5 | Efsane | 1000 |

## Rozetler

| Rozet | Koşul |
|---|---|
| İlk Film | 1 film izle |
| Eleştirmen | 10 yorum yaz |
| Tür Kâşifi | 5 farklı türde film izle |
| Zaman Yolcusu | 1980 öncesi 3 film izle |
| Kulüp Sadığı | 4 görev tamamla |

## Görevler

Yönetici; başlangıç ve bitiş tarihi, hedef ve ödül puanı olan görevler tanımlar. "Haftanın filmi" de belirli bir filme bağlı bir görevdir.

## Veritabanı tabloları

| Tablo | Ne tutar |
|---|---|
| User | Üyeler ve rolleri (oyuncu / yönetici) |
| Film | Film adı, yılı, türü |
| Watch | Kim hangi filmi izledi, yorumu ne |
| PointLog | Puan geçmişi |
| Badge | Rozetler ve koşulları |
| UserBadge | Kim hangi rozeti kazandı |
| Quest | Görevler |
| UserQuest | Kim hangi görevi tamamladı |

## İş bölümü

| Eren Güven | Melih Atahan Akgün |
|---|---|
| Kayıt ve giriş, roller ve yetki kontrolü | Canlı adreste deneme |
| Yönetici paneli (rozet ve görev yönetimi) | |
| Film listesi, izleme kaydı ve yorum | |
| Puan, seviye, rozet ve görev hesabı | |
| Liderlik tablosu ve Route Handler | |
| Profil, ilerleme çubuğu ve anlık bildirim | |
| Yayına alma, README ve ekran görüntüleri | |

**Birlikte:** veritabanı şeması, seed verisi, sunum
