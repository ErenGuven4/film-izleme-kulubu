import type { BadgeCondition } from "@/generated/prisma/enums"; // Şemadaki rozet koşulları

// Rozet koşullarının ekranda görünen adları
export const kosulAdlari: Record<BadgeCondition, string> = {
  FILM_COUNT: "İzlenen film sayısı",
  REVIEW_COUNT: "Yazılan yorum sayısı",
  GENRE_COUNT: "Farklı tür sayısı",
  OLD_FILM_COUNT: "1980 öncesi film sayısı",
  QUEST_COUNT: "Tamamlanan görev sayısı",
};
