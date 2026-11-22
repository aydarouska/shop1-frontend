import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { registerUser, clearError } from "../store/authSlice";
import useI18n from "../hooks/useI18n";
import AuthLayout from "./AuthLayout";

// تم تعديلها: صفحه انشاء حساب جديد بالبيانات الجديده
// الحقول المطلوبه: الاسم الاول - اسم العائله - الايميل - الموبايل - كلمه المرور
// و اقتراحاتنا الزياده: تأكيد كلمه المرور + الموافقه على الشروط
// بعد التسجيل المستخدم بيروح لصفحه التأكيد (/verify) يكتب الكودين

// رقم موبايل مصرى: 11 رقم بيبدأ بـ 010 او 011 او 012 او 015
const EGYPT_PHONE = /^01[0125]\d{8}$/;

// قوه كلمه المرور من 0 لـ 4 (بنعرضها كشريط ملون)
const passwordScore = (p) =>
  [p.length >= 8, /[A-Za-z]/.test(p) && /\d/.test(p), /[A-Z]/.test(p) && /[a-z]/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean)
    .length;

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useI18n();
  const { user, status, error } = useSelector((state) => state.auth);
  // بيانات الفورم
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });
  // اظهار/اخفاء كلمه المرور
  const [showPassword, setShowPassword] = useState(false);
  // خطأ محلى (قبل الارسال للسيرفر)
  const [localError, setLocalError] = useState("");
  // الصفحه اللى كان رايحلها قبل التسجيل (نرجعه ليها بعد التأكيد)
  const from = location.state?.from || "/";

  // بعد التسجيل: لو الحساب محتاج تأكيد نوديه لصفحه التأكيد - غير كده نرجعه مكانه
  useEffect(() => {
    if (!user) return;
    if (user.isVerified === false) navigate("/verify", { replace: true, state: { from } });
    else navigate(from, { replace: true });
  }, [user, from, navigate]);

  // نمسح اى خطأ قديم لما الصفحه تفتح
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  // تحديث اى حقل (الـ checkbox قيمته checked مش value)
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    setLocalError("");
  };

  // نفس شروط السيرفر بالظبط - عشان المستخدم يعرف الغلط فورا من غير ما يستنى
  const validate = () => {
    if (form.firstName.trim().length < 2) return t("auth.firstNameMin");
    if (form.lastName.trim().length < 2) return t("auth.lastNameMin");
    if (!EGYPT_PHONE.test(form.phone.replace(/\D/g, "").replace(/^20/, "0"))) return t("auth.phoneInvalid");
    if (form.password.length < 8 || !/[A-Za-z]/.test(form.password) || !/\d/.test(form.password))
      return t("auth.passwordRule");
    if (form.password !== form.confirmPassword) return t("auth.passwordMismatch");
    if (!form.acceptTerms) return t("auth.termsRequired");
    return "";
  };

  // ارسال الفورم
  const handleSubmit = (e) => {
    e.preventDefault();
    const message = validate();
    if (message) return setLocalError(message);
    dispatch(registerUser({ ...form, firstName: form.firstName.trim(), lastName: form.lastName.trim() }));
  };

  const shownError = localError || (error === "NETWORK_ERROR" ? t("error.network") : error);
  const score = passwordScore(form.password);

  return (
    <AuthLayout title={t("auth.registerTitle")} subtitle={t("auth.registerSubtitle")} step={1}>
      {shownError && <div className="alert alert-danger py-2">{shownError}</div>}
      <form onSubmit={handleSubmit} className="d-grid gap-3" noValidate>
        {/* الاسم الاول و اسم العائله جنب بعض */}
        <div className="row g-3">
          <div className="col-sm-6">
            <label className="form-label" htmlFor="firstName">{t("auth.firstName")}</label>
            <input id="firstName" name="firstName" required className="form-control" value={form.firstName} onChange={handleChange} autoComplete="given-name" />
          </div>
          <div className="col-sm-6">
            <label className="form-label" htmlFor="lastName">{t("auth.lastName")}</label>
            <input id="lastName" name="lastName" required className="form-control" value={form.lastName} onChange={handleChange} autoComplete="family-name" />
          </div>
        </div>
        <div>
          <label className="form-label" htmlFor="email">{t("auth.email")}</label>
          <input id="email" name="email" type="email" dir="ltr" required className="form-control" value={form.email} onChange={handleChange} autoComplete="email" />
          <div className="form-text">{t("auth.emailHint")}</div>
        </div>
        {/* الموبايل: كود مصر +20 ثابت قبل الرقم */}
        <div>
          <label className="form-label" htmlFor="phone">{t("auth.phone")}</label>
          <div className="input-group" dir="ltr">
            <span className="input-group-text">🇪🇬 +20</span>
            <input id="phone" name="phone" type="tel" inputMode="numeric" required className="form-control" placeholder="01xxxxxxxxx" value={form.phone} onChange={handleChange} autoComplete="tel-national" maxLength={13} />
          </div>
          <div className="form-text">{t("auth.phoneHint")}</div>
        </div>
        <div>
          <label className="form-label" htmlFor="password">{t("auth.password")}</label>
          <div className="input-group" dir="ltr">
            <input id="password" name="password" type={showPassword ? "text" : "password"} required className="form-control" value={form.password} onChange={handleChange} autoComplete="new-password" />
            <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPassword(!showPassword)} aria-label={t("auth.togglePassword")}>
              {showPassword ? "🙈" : "👁"}
            </button>
          </div>
          {/* شريط قوه كلمه المرور */}
          <div className="pw-meter mt-2" data-score={score}>
            <span /><span /><span /><span />
          </div>
          <div className="form-text">{t("auth.passwordRule")}</div>
        </div>
        <div>
          <label className="form-label" htmlFor="confirmPassword">{t("auth.confirmPassword")}</label>
          <input id="confirmPassword" name="confirmPassword" type={showPassword ? "text" : "password"} dir="ltr" required className="form-control" value={form.confirmPassword} onChange={handleChange} autoComplete="new-password" />
        </div>
        {/* الموافقه على الشروط و سياسه الخصوصيه */}
        <div className="form-check">
          <input id="acceptTerms" name="acceptTerms" type="checkbox" className="form-check-input" checked={form.acceptTerms} onChange={handleChange} />
          <label className="form-check-label small" htmlFor="acceptTerms">{t("auth.acceptTerms")}</label>
        </div>
        <button type="submit" className="btn btn-primary btn-lg btn-glow" disabled={status === "loading"}>
          {status === "loading" ? <span className="spinner-border spinner-border-sm" /> : t("auth.createAccount")}
        </button>
      </form>
      <p className="text-center mt-3 mb-0 small">
        {t("auth.haveAccount")} <Link to="/login" state={{ from }}>{t("nav.login")}</Link>
      </p>
    </AuthLayout>
  );
}
