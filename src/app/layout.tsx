import type { Metadata } from "next"; // Sayfa bilgilerinin tipini getirir
import { Limelight } from "next/font/google"; // Sinema tabelası görünümlü yazı tipi
import UstMenu from "@/components/UstMenu"; // Üst menü
import "./globals.css"; // Genel stilleri yükler

// Başlık yazı tipi (latin-ext: ş, ğ, ı gibi harfler için)
const baslikYazisi = Limelight({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-baslik" });

// Tarayıcı sekmesinde görünen başlık ve açıklama
export const metadata: Metadata = {
  title: "Film İzleme Kulübü",
  description: "Film izle, yorum yaz, puan ve rozet kazan",
};

// Bütün sayfaları saran ortak iskelet
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Sayfa dilini Türkçe yapar
    <html lang="tr" className={baslikYazisi.variable}>
      <body>
        <UstMenu />
        {/* children: o an açık olan sayfa */}
        {children}
      </body>
    </html>
  );
}
