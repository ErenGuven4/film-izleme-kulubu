import type { Metadata } from "next"; // Sayfa bilgilerinin tipini getirir
import UstMenu from "@/components/UstMenu"; // Üst menü
import "./globals.css"; // Genel stilleri yükler

// Tarayıcı sekmesinde görünen başlık ve açıklama
export const metadata: Metadata = {
  title: "Film İzleme Kulübü",
  description: "Film izle, yorum yaz, puan ve rozet kazan",
};

// Bütün sayfaları saran ortak iskelet
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Sayfa dilini Türkçe yapar
    <html lang="tr">
      <body>
        <UstMenu />
        {/* children: o an açık olan sayfa */}
        {children}
      </body>
    </html>
  );
}
