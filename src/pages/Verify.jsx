import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { verifyCode, resendCode, changePhone } from "../store/authSlice";
import { toastError, toastSuccess } from "../utils/toast";
import useI18n from "../hooks/useI18n";
import AuthLayout from "./AuthLayout";

// تم الاضافه: صفحه تأكيد الحساب
// المستخدم بيكتب كود الايميل و كود الموبايل (كل كود 6 ارقام - صالح 10 دقايق)
// و يقدر يطلب كود جديد كل دقيقه او يعدل رقم الموبايل لو كتبه غلط

// مده الانتظار قبل طلب كود جديد (نفس السيرفر)
const COOLDOWN = 60;

// كارت قناه واحده (ايميل او موبايل)
function ChannelCard({ channel, target, verified, devCode, onVerified, children }) {
  const dispatch = useDispatch();
  const { t } = useI18n();
  // الكود اللى المستخدم بيكتبه
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  // عداد الثوانى قبل ما يقدر يطلب كود جديد (بيبدأ بدقيقه لان الكود لسه متبعت)
  const [wait, setWait] = useState(COOLDOWN);

  // العداد بينقص ثانيه كل ثانيه لحد الصفر
  useEffect(() => {
    if (verified || wait <= 0) return undefined;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [wait, verified]);

  // ارسال الكود للتأكيد
  const submit = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code)) return toastError(t("verify.codeFormat"));
    setLoading(true);
    try {
      await dispatch(verifyCode({ channel, code })).unwrap();
      toastSuccess(t(`verify.${channel}Done`));
      onVerified?.();
    } catch (message) {
      toastError(message);
    } finally {
      setLoading(false);
    }
  };

  // طلب كود جديد
  const resend = async () => {
    try {
      await dispatch(resendCode(channel)).unwrap();
      toastSuccess(t("verify.resent"));
      setWait(COOLDOWN);
    } catch (message) {
      toastError(message);
    }
  };

  return (
    <div className={`verify-card ${verified ? "is-done" : ""}`}>
      <div className="d-flex align-items-center gap-3 mb-3">
        <span className="verify-icon">{channel === "email" ? "✉️" : "📱"}</span>
        <div className="flex-grow-1 min-w-0">
          <div className="fw-bold">{t(`verify.${channel}Title`)}</div>
          <div className="small text-secondary text-truncate ltr-text">{target}</div>
        </div>
        {verified && <span className="badge rounded-pill text-bg-success">✓ {t("verify.done")}</span>}
      </div>

      {!verified && (
        <>
          {/* وضع العرض التجريبى: الكود بيظهر هنا لو الارسال الحقيقى مش متظبط */}
          {devCode && (
            <div className="alert alert-warning py-2 small mb-2">
              {t("verify.demoCode")} <b className="ltr-text fs-6">{devCode}</b>
            </div>
          )}
          <form onSubmit={submit} className="d-flex gap-2">
            <input
              className="form-control form-control-lg otp-input"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="••••••"
              dir="ltr"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              aria-label={t(`verify.${channel}Title`)}
            />
            <button className="btn btn-primary px-4" disabled={loading}>
              {loading ? <span className="spinner-border spinner-border-sm" /> : t("verify.confirm")}
            </button>
          </form>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-2 small">
            <button type="button" className="btn btn-link btn-sm p-0" disabled={wait > 0} onClick={resend}>
              {wait > 0 ? t("verify.resendIn", { s: wait }) : t("verify.resend")}
            </button>
            {children}
          </div>
        </>
      )}
    </div>
  );
}

export default function Verify() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useI18n();
  const { user, devCodes } = useSelector((state) => state.auth);
  // تعديل رقم الموبايل
  const [editingPhone, setEditingPhone] = useState(false);
  const [newPhone, setNewPhone] = useState("");
  const phoneRef = useRef(null);
  // الصفحه اللى نرجعه ليها بعد التأكيد
  const from = location.state?.from || "/";

  // لما الحساب كله يتأكد نرجعه للصفحه اللى كان رايحلها
  useEffect(() => {
    if (user?.isVerified) {
      const id = setTimeout(() => navigate(from, { replace: true }), 900);
      return () => clearTimeout(id);
    }
    return undefined;
  }, [user, from, navigate]);

  // اول ما يدوس "تعديل الرقم" نحط الماوس فى الخانه
  useEffect(() => {
    if (editingPhone) phoneRef.current?.focus();
  }, [editingPhone]);

  // الصفحه دى للمستخدم المسجل بس
  if (!user) return <Navigate to="/login" replace />;

  // حفظ الرقم الجديد (السيرفر بيبعت كود عليه)
  const savePhone = async (e) => {
    e.preventDefault();
    try {
      await dispatch(changePhone(newPhone)).unwrap();
      toastSuccess(t("verify.phoneChanged"));
      setEditingPhone(false);
      setNewPhone("");
    } catch (message) {
      toastError(message);
    }
  };

  // رقم الموبايل بشكل مصرى (0101...) بدل +20101...
  const localPhone = (user.phone || "").replace(/^\+20/, "0");

  return (
    <AuthLayout title={t("verify.title")} subtitle={t("verify.subtitle")} step={2}>
      {user.isVerified ? (
        <div className="text-center py-4">
          <div className="success-burst">✓</div>
          <h2 className="h5 fw-bold mt-3">{t("verify.allDone")}</h2>
        </div>
      ) : (
        <div className="d-grid gap-3">
          <ChannelCard channel="email" target={user.email} verified={user.emailVerified} devCode={devCodes.email} />
          <ChannelCard channel="phone" target={localPhone} verified={user.phoneVerified} devCode={devCodes.phone}>
            {/* زرار تعديل الرقم (لو كتبه غلط وقت التسجيل) */}
            {!editingPhone && (
              <button type="button" className="btn btn-link btn-sm p-0 text-secondary" onClick={() => setEditingPhone(true)}>
                {t("verify.wrongNumber")}
              </button>
            )}
          </ChannelCard>
          {editingPhone && (
            <form onSubmit={savePhone} className="d-flex gap-2">
              <input ref={phoneRef} className="form-control" dir="ltr" inputMode="numeric" placeholder="01xxxxxxxxx" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} />
              <button className="btn btn-outline-primary text-nowrap">{t("verify.sendToNew")}</button>
              <button type="button" className="btn btn-light" onClick={() => setEditingPhone(false)}>✕</button>
            </form>
          )}
          <p className="small text-secondary mb-0">{t("verify.note")}</p>
        </div>
      )}
    </AuthLayout>
  );
}
