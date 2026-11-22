import { useSelector } from "react-redux";
import useI18n from "../hooks/useI18n";

// تم تعديلها: الشكل المشترك لصفحات الدخول و التسجيل و التأكيد
// على الكمبيوتر: لوحه ملونه فيها مميزات المتجر + الفورم جنبها
// على الموبايل: الفورم بس (اللوحه بتختفى)
// step = رقم الخطوه (1 تسجيل - 2 تأكيد) و لو مش موجود مابيظهرش شريط الخطوات
export default function AuthLayout({ title, subtitle, step, children }) {
  const { t, tr } = useI18n();
  // اسم المتجر من الاعدادات (اللى الادمن بيكتبه) و لو مش موجود الاسم الافتراضى
  const settings = useSelector((state) => state.settings.data);
  const storeName = settings ? tr(settings, "storeName") || t("brand") : t("brand");
  // مميزات المتجر اللى بتظهر فى اللوحه الملونه
  const perks = ["auth.perk1", "auth.perk2", "auth.perk3"];

  return (
    <div className="auth-page">
      {/* دواير ملونه بتتحرك فى الخلفيه (ديكور) */}
      <span className="auth-blob auth-blob-1" aria-hidden="true" />
      <span className="auth-blob auth-blob-2" aria-hidden="true" />
      <div className="container py-4 py-lg-5 position-relative">
        <div className="auth-shell row g-0 mx-auto">
          {/* اللوحه الملونه (كمبيوتر بس) */}
          <aside className="col-lg-5 d-none d-lg-flex auth-aside">
            <div>
              <div className="auth-logo">🛍️ {storeName}</div>
              <h2 className="display-6 fw-bold mt-4 mb-3">{t("auth.asideTitle")}</h2>
              <p className="opacity-75 mb-4">{t("auth.asideText")}</p>
              <ul className="list-unstyled d-grid gap-3 mb-0">
                {perks.map((key) => (
                  <li key={key} className="d-flex gap-2 align-items-center">
                    <span className="auth-check">✓</span> {t(key)}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          {/* الفورم */}
          <section className="col-lg-7 auth-main">
            {step && (
              <ol className="auth-steps" aria-label={t("auth.steps")}>
                <li className={step >= 1 ? "on" : ""}>{t("auth.stepAccount")}</li>
                <li className={step >= 2 ? "on" : ""}>{t("auth.stepVerify")}</li>
              </ol>
            )}
            <h1 className="h3 fw-bold mb-1">{title}</h1>
            <p className="text-secondary mb-4">{subtitle}</p>
            {children}
          </section>
        </div>
      </div>
    </div>
  );
}
