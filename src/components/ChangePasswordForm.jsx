// هو ملف لفورم تغيير الباسورد و هو خاص بصفحه حسابى (DashBoard.jsx)
import { useState } from "react";
import * as authApi from "../api/auth";
import { getErrorMessage } from "../api/errors";
import { toastSuccess } from "../utils/toast";
import useI18n from "../hooks/useI18n";

const EMPTY = { currentPassword: "", newPassword: "", confirmPassword: "" }; // الحاله المبدئيه للفورم تكون فاضيه

export default function ChangePasswordForm() {
  const { t } = useI18n();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(""); // رساله الخطأ
  const [saving, setSaving] = useState(false); // true وقت ارسال الطلب

  // هذا يقوم بتحديث الحقل اللى المستخدم بيكتب فيه وده بيتم عن طريق ال name بتاع الحقل
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // هى داله لارسال الباسورد الجديد وده بيتم عن طريق ال changePassword في api/auth.js
  const handleSubmit = async (e) => {
    e.preventDefault();
    // يعنى مثلا لو الباسورد الجديد و التاكيد مش زى بعض مانبعتش الطلب
    if (form.newPassword !== form.confirmPassword) {
      setError(t("auth.passwordMismatch"));
      return;
    }
    setSaving(true);
    setError("");
    try {
      const res = await authApi.changePassword(form);
      localStorage.setItem("token", res.data.data.token); // حفظ الـ token الجديد لان القديم اتلغى
      setForm(EMPTY);
      toastSuccess(t("auth.passwordChanged"));
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message === "NETWORK_ERROR" ? t("error.network") : message);
    } finally {
      setSaving(false);
    }
  };

  // بيانات الحقول التلاته: الاسم - العنوان - نوع الملء التلقائى فى المتصفح
  const fields = [
    ["currentPassword", "auth.currentPassword", "current-password"],
    ["newPassword", "auth.newPassword", "new-password"],
    ["confirmPassword", "auth.confirmPassword", "new-password"],
  ];

  return (
    <div className="card mt-3">
      <div className="card-body">
        <h2 className="h6 fw-bold mb-3">{t("auth.changePassword")}</h2>
        {/* رساله الخطأ */}
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <form onSubmit={handleSubmit} className="d-grid gap-3">
          {fields.map(([name, label, autoComplete]) => (
            <div key={name}>
              <label className="form-label" htmlFor={name}>{t(label)}</label>
              <input id={name} name={name} type="password" dir="ltr" required className="form-control" value={form[name]} onChange={handleChange} autoComplete={autoComplete} />
              {/* شروط الباسورد تحت حقل الباسورد الجديد بس */}
              {name === "newPassword" && <div className="form-text">{t("auth.newPasswordRule")}</div>}
            </div>
          ))}
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? <span className="spinner-border spinner-border-sm" /> : t("auth.changePassword")}
          </button>
        </form>
      </div>
    </div>
  );
}
