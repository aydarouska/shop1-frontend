import { copyFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// بلجن Tailwind الرسمى لـ Vite (من غير ما نحتاج postcss config)
import tailwindcss from "@tailwindcss/vite";

// تم الاضافه: GitHub Pages مابيعرفش روابط React (زى /login) لو المستخدم عمل refresh
// فبعد كل build بنعمل نسخه من index.html باسم 404.html عشان اى رابط يفتح الموقع عادى
const spaFallback = () => ({
  name: "spa-404-fallback",
  apply: "build",
  closeBundle() {
    const dist = resolve(dirname(fileURLToPath(import.meta.url)), "dist");
    copyFileSync(resolve(dist, "index.html"), resolve(dist, "404.html"));
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), spaFallback()],
  // مهم لـ GitHub Pages (الموقع شغال تحت /E-commerce-frontend-training-one/)
  // و وقت التطوير افتح: http://localhost:5173/E-commerce-frontend-training-one/
  base: "/E-commerce-frontend-training-one/",
});
