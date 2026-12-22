import NextAuth from "next-auth"; // Auth.js kütüphanesi
import Credentials from "next-auth/providers/credentials"; // E-posta ve parola ile giriş yöntemi
import { compare } from "bcryptjs"; // Parolayı hash ile karşılaştırır
import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı
import { girisSemasi } from "@/lib/dogrulama"; // Giriş formunun kuralları

// Auth.js ayarları: auth oturumu okur, signIn giriş yapar, signOut çıkış yapar
export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt" }, // Oturumu imzalı bir çerezde tutar
  pages: { signIn: "/giris" }, // Kendi giriş sayfamızı kullanır
  providers: [
    Credentials({
      // Girişi kontrol eder: doğruysa kullanıcıyı, yanlışsa null döndürür
      async authorize(bilgiler) {
        const sonuc = girisSemasi.safeParse(bilgiler); // Gelen bilgiyi sunucuda doğrular
        if (!sonuc.success) return null; // Bilgi geçersizse girişi reddeder

        // Üyeyi e-postasına göre bulur
        const uye = await prisma.user.findUnique({ where: { email: sonuc.data.email } });
        if (!uye) return null; // Üye yoksa girişi reddeder

        // Yazılan parola kayıtlı hash ile uyuşmuyorsa girişi reddeder
        if (!(await compare(sonuc.data.parola, uye.passwordHash))) return null;

        return { id: String(uye.id), name: uye.name }; // Oturuma yazılacak bilgiler
      },
    }),
  ],
  callbacks: {
    // Üye numarasını oturuma ekler (token.sub: çerezdeki üye numarası)
    session({ session, token }) {
      session.user.id = token.sub!;
      return session;
    },
  },
});
