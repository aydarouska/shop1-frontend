// بيانات البانرات اللى بتظهر فى السلايدر فى الصفحه الرئيسيه
// كل بانر ليه عنوان و وصف و زرار بالعربى (title) و بالانجليزى (titleEn)
// category هو اسم التصنيف (بالعربى زى ما هو فى قاعده البيانات) اللى الزرار هيفلتر بيه
// تم تعديلها: الصور بقت صور منتجات محفوظه فى المشروع (الباك اند /static/products) بدل لينكات خارجيه
// و كل بانر ليه تدرج الوان (gradient) خاص بيه
export const banners = [
  {
    id: 1,
    title: "أحدث الموبايلات وصلت",
    titleEn: "The newest phones are here",
    subtitle: "آيفون 17 برو ماكس وجالاكسي S25 ألترا وأكتر",
    subtitleEn: "iPhone 17 Pro Max, Galaxy S25 Ultra and more",
    cta: "تسوق الموبايلات",
    ctaEn: "Shop phones",
    category: "موبايلات",
    image: "/static/products/iphone-17-pro-max.jpg",
    gradient: "linear-gradient(120deg, #312e81 0%, #4f46e5 50%, #7c3aed 100%)",
  },
  {
    id: 2,
    title: "صوت أنقى، عزل أقوى",
    titleEn: "Purer sound, deeper silence",
    subtitle: "إيربودز وسماعات رأس بعزل ضوضاء نشط",
    subtitleEn: "AirPods and headphones with active noise cancellation",
    cta: "شوف السماعات",
    ctaEn: "Explore audio",
    category: "سماعات وإكسسوارات",
    image: "/static/products/airpods-max.jpg",
    gradient: "linear-gradient(120deg, #0f172a 0%, #0e7490 55%, #14b8a6 100%)",
  },
  {
    id: 3,
    title: "كوتشيات الماركات الأصلية",
    titleEn: "Original brand sneakers",
    subtitle: "نايك وأديداس وبوما بأحدث الموديلات",
    subtitleEn: "Nike, Adidas and Puma in the latest styles",
    cta: "تسوق الأحذية",
    ctaEn: "Shop sneakers",
    category: "أحذية",
    image: "/static/products/nike-dunk-low-panda.jpg",
    gradient: "linear-gradient(120deg, #7c2d12 0%, #ea580c 50%, #f59e0b 100%)",
  },
  {
    id: 4,
    title: "عطور فاخرة تليق بيك",
    titleEn: "Luxury fragrances for you",
    subtitle: "ديور وشانيل وأشهر العطور العالمية",
    subtitleEn: "Dior, Chanel and the world's favourite scents",
    cta: "اكتشف العطور",
    ctaEn: "Discover fragrances",
    category: "عطور",
    image: "/static/products/dior-sauvage.jpg",
    gradient: "linear-gradient(120deg, #500724 0%, #be185d 50%, #ec4899 100%)",
  },
];
