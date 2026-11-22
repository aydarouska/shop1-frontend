// تم الاضافه: رابط الباك اند فى مكان واحد
// 1) لو فى VITE_API_URL فى ملف .env بيستخدمه (على جهازك: http://localhost:5000/api)
// 2) لو مفيش (زى النسخه اللى على GitHub Pages) بيستخدم الباك اند اللى على Vercel
export const API_URL = import.meta.env.VITE_API_URL || "https://egypt-store-api.vercel.app/api";
