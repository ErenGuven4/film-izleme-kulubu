const ucSaat = 3 * 60 * 60 * 1000; // Türkiye, UTC'den 3 saat ileridedir

// Bugünün 00:00 anını bulur (Türkiye saatiyle)
export function gunBasi() {
  const gun = new Date(Date.now() + ucSaat); // Türkiye'deki şu an
  gun.setUTCHours(0, 0, 0, 0); // Saati gece yarısı yapar
  return new Date(gun.getTime() - ucSaat); // Tekrar UTC'ye çevirir
}

// Bu haftanın pazartesi 00:00 anını bulur (Türkiye saatiyle)
export function haftaBasi() {
  const bugun = gunBasi();
  const gecenGun = (new Date(bugun.getTime() + ucSaat).getUTCDay() + 6) % 7; // Pazartesiden beri geçen gün sayısı
  return new Date(bugun.getTime() - gecenGun * 24 * 60 * 60 * 1000); // O kadar gün geri gider
}
