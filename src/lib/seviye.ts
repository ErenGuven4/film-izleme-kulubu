// Seviyeler: esik, o seviyeye geçmek için gereken toplam puan
export const seviyeler = [
  { no: 1, ad: "Figüran", esik: 0 },
  { no: 2, ad: "Yardımcı Oyuncu", esik: 100 },
  { no: 3, ad: "Başrol", esik: 300 },
  { no: 4, ad: "Yönetmen", esik: 600 },
  { no: 5, ad: "Efsane", esik: 1000 },
];

// Toplam puana göre üyenin seviyesini bulur
export function seviyeBul(toplamPuan: number) {
  // Puanın yettiği en yüksek seviyeyi seçer (findLast: listeyi sondan başa arar)
  const seviye = seviyeler.findLast((s) => toplamPuan >= s.esik) ?? seviyeler[0];

  // Eşiği henüz geçilmemiş ilk seviyeyi bulur, son seviyede yoktur
  const sonraki = seviyeler.find((s) => s.esik > toplamPuan);

  // Seviyenin bilgilerine sonraki seviyenin eşiğini ekler (son seviyede null)
  return { ...seviye, sonrakiEsik: sonraki?.esik ?? null };
}
