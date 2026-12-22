import { handlers } from "@/auth"; // Auth.js'in hazır istek işleyicileri

// Auth.js'in oturum isteklerini karşılar (/api/auth/...)
export const { GET, POST } = handlers;
