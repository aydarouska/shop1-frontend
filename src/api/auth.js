// طلبات تسجيل الدخول وإنشاء الحساب وتسجيل الخروج وبيانات المستخدم الحالي
import api from "./axios";

export const register = (userData) => api.post("/auth/register", userData);
export const login = (userData) => api.post("/auth/login", userData);
export const logout = () => api.post("/auth/logout");
export const getMe = () => api.get("/auth/me");

// تم الاضافه: تأكيد الحساب بالكود - channel = "email" او "phone"
export const verifyCode = (channel, code) => api.post(`/auth/verify/${channel}`, { code });
// تم الاضافه: طلب كود جديد
export const resendCode = (channel) => api.post(`/auth/verify/${channel}/resend`);
// تم الاضافه: تغيير الباسورد - data = { currentPassword, newPassword, confirmPassword }
export const changePassword = (data) => api.patch("/auth/password", data);
// تم الاضافه: تعديل رقم الموبايل قبل التأكيد (لو اتكتب غلط)
export const changePhone = (phone) => api.patch("/auth/phone", { phone });
