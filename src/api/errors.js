import { translateServerMessage } from "./serverMessages";

// يستخرج رسالة الخطأ من رد السيرفر
// شكل الرد: { success: false, message: "...", errors: [{ field, message }] }
// تم تعديلها: الرساله بتتترجم للعربى لو لغه الموقع عربى (السيرفر بيبعتها انجليزى)
export function getErrorMessage(error) {
  const data = error?.response?.data;
  if (data?.errors?.length) return translateServerMessage(data.errors[0].message);
  if (data?.message) return translateServerMessage(data.message);
  if (error?.code === "ERR_NETWORK") return "NETWORK_ERROR";
  return translateServerMessage("Something went wrong. Please try again later.");
}
