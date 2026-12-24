import type { BadgeCondition } from "@/generated/prisma/enums"; // Şemadaki rozet koşulları

// Film türlerinin görsel dosyası adları
const turler: Record<string, string> = {
  Aksiyon: "aksiyon",
  "Bilim Kurgu": "bilim-kurgu",
  Animasyon: "animasyon",
  Komedi: "komedi",
  Dram: "dram",
  Suç: "suc",
  Korku: "korku",
  Fantastik: "fantastik",
};

// Türün görselini verir, tür yoksa sinema salonunu verir
export const turGorseli = (tur?: string | null) =>
  tur && turler[tur] ? `/gorseller/tur-${turler[tur]}.svg` : "/gorseller/sinema.svg";

// Rozetin madalyasını koşuluna göre verir
export const rozetGorseli = (kosul: BadgeCondition) => `/gorseller/rozet-${kosul}.svg`;

// Seviyenin görselini verir (1 ile 5 arası)
export const seviyeGorseli = (no: number) => `/gorseller/seviye-${no}.svg`;
