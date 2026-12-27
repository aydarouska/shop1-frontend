// ترجمه رسايل الاخطاء اللى جايه من الباك اند (السيرفر بيبعتها بالانجليزى)
// لما اللغه عربى بنعرض الترجمه دى - عشان الموقع كله يبقى بلغه واحده
// لو رساله مش موجوده هنا بتظهر زى ما هى

// الرسايل الثابته: النص الانجليزى -> الترجمه العربى
const AR = {
  "A cancelled order can't be reopened": "الطلب الملغي مينفعش يرجع تاني",
  "Address is required": "العنوان مطلوب",
  "Already verified": "اتأكد قبل كده",
  "Card integration ID must be a number": "رقم تكامل الكارت لازم يكون رقم",
  "Category cannot be empty": "التصنيف مينفعش يبقى فاضي",
  "Category is required": "التصنيف مطلوب",
  "City is required": "المدينة مطلوبة",
  "Couldn't verify this payment": "مقدرناش نتأكد من عملية الدفع دي",
  "Count in stock cannot be negative": "الكمية في المخزن مينفعش تبقى بالسالب",
  "Current password is incorrect": "كلمة المرور الحالية غلط",
  "Description cannot be empty": "الوصف مينفعش يبقى فاضي",
  "Description is required": "الوصف مطلوب",
  "Email is already registered": "البريد الإلكتروني ده مسجل قبل كده",
  "Email is required": "البريد الإلكتروني مطلوب",
  "Exchange rate must be greater than 0": "سعر الدولار لازم يكون أكبر من صفر",
  "First name is required": "الاسم الأول مطلوب (حرفين على الأقل)",
  "Forbidden: admin access required": "الصفحة دي للأدمن بس",
  "Free shipping threshold can't be negative": "حد الشحن المجاني مينفعش يبقى بالسالب",
  "Full name is required": "الاسم بالكامل مطلوب",
  "Images must be an array of URLs": "الصور لازم تكون روابط",
  "Invalid channel": "طلب غير صحيح",
  "Invalid email or password": "البريد الإلكتروني أو كلمة المرور غلط",
  "Invalid order status": "حالة الطلب غير صحيحة",
  "Invalid payment status": "حالة الدفع غير صحيحة",
  "Item not in cart": "المنتج مش في السلة",
  "Last name is required": "اسم العائلة مطلوب (حرفين على الأقل)",
  "Main image URL cannot be empty": "رابط الصورة الأساسية مينفعش يبقى فاضي",
  "Main image URL is required": "الصورة الأساسية مطلوبة",
  "Name cannot be empty": "الاسم مينفعش يبقى فاضي",
  "Name is required": "الاسم مطلوب",
  "No receipt uploaded": "مفيش إيصال مرفوع",
  "Not authorized, no token provided": "لازم تسجل دخول الأول",
  "Not authorized, user no longer exists": "الحساب ده مبقاش موجود",
  "Not authorized, token expired": "انتهت جلستك، سجل دخول تاني",
  "Online payment isn't configured yet": "الدفع الأونلاين لسه مش متفعل",
  "Order not found": "الطلب مش موجود",
  "Password is required": "كلمة المرور مطلوبة",
  "Password must be at least 8 characters long": "كلمة المرور لازم تكون 8 حروف على الأقل",
  "Password must contain at least one letter": "كلمة المرور لازم يكون فيها حرف واحد على الأقل",
  "Password must contain at least one number": "كلمة المرور لازم يكون فيها رقم واحد على الأقل",
  "Passwords do not match": "كلمتين المرور مش زي بعض",
  "Paymob HMAC secret looks invalid": "مفتاح HMAC شكله غلط",
  "Paymob public key must start with egy_pk_": "المفتاح العام لازم يبدأ بـ egy_pk_",
  "Paymob secret key must start with egy_sk_": "المفتاح السري لازم يبدأ بـ egy_sk_",
  "Phone number is already registered": "رقم الموبايل ده مسجل قبل كده",
  "Phone number is already verified": "رقم الموبايل اتأكد قبل كده",
  "Phone number is required": "رقم الموبايل مطلوب",
  "Please attach a screenshot of the transfer": "من فضلك ارفع صورة التحويل",
  "Please choose a payment method": "اختار طريقة الدفع",
  "Please enter a valid Egyptian mobile number": "اكتب رقم موبايل مصري صحيح (11 رقم يبدأ بـ 01)",
  "Please provide a valid email address": "اكتب بريد إلكتروني صحيح",
  "Please verify your email and phone number first": "لازم تأكد البريد الإلكتروني ورقم الموبايل الأول",
  "Please wait a minute before requesting a new code": "استنى دقيقة قبل ما تطلب كود جديد",
  "Price is required": "السعر مطلوب",
  "Price must be a positive number": "السعر لازم يكون رقم موجب",
  "Product not found": "المنتج مش موجود",
  "Quantity must be at least 1": "الكمية لازم تكون 1 على الأقل",
  "Role must be either 'user' or 'admin'": "الصلاحية لازم تكون مستخدم أو أدمن",
  "Shipping fee can't be negative": "مصاريف الشحن مينفعش تبقى بالسالب",
  "The demo account password can't be changed": "مينفعش تغير كلمة مرور الحساب التجريبي",
  "The new password must be different from the current one": "كلمة المرور الجديدة لازم تكون مختلفة عن الحالية",
  "The code has expired. Please request a new one.": "الكود انتهت صلاحيته، اطلب كود جديد",
  "The code is incorrect": "الكود غلط",
  "This order can no longer be cancelled": "الطلب ده مينفعش يتلغي دلوقتي",
  "This order can no longer be updated": "الطلب ده مينفعش يتعدل دلوقتي",
  "This order is already paid": "الطلب ده اتدفع قبل كده",
  "This order is not paid online": "الطلب ده مش مدفوع أونلاين",
  "This order is paid online, no receipt needed": "الطلب ده مدفوع أونلاين ومش محتاج إيصال",
  "This order was cancelled": "الطلب ده اتلغى",
  "This payment method is not available right now": "طريقة الدفع دي مش متاحة دلوقتي",
  "Too many wrong attempts. Please request a new code.": "محاولات غلط كتير، اطلب كود جديد",
  "User not found": "المستخدم مش موجود",
  "Validation failed": "في بيانات ناقصة أو غلط",
  "Wallet integration ID must be a number": "رقم تكامل المحفظة لازم يكون رقم",
  "You cannot change your own role": "مينفعش تغير صلاحية حسابك انت",
  "You cannot delete your own account": "مينفعش تمسح حسابك انت",
  "You must accept the terms and privacy policy": "لازم توافق على الشروط وسياسة الخصوصية",
  "Your cart is empty": "السلة فاضية",
  "Something went wrong. Please try again later.": "حصلت مشكلة، جرب تاني بعد شوية",
};

// الرسايل اللى فيها رقم او اسم بيتغير (بنطابقها بـ regex)
const AR_PATTERNS = [
  [/^Only (\d+) left in stock$/, (m) => `فاضل ${m[1]} بس في المخزن`],
  [/^"(.+)" doesn't have enough stock$/, (m) => `"${m[1]}" الكمية المتاحة منه مش كفاية`],
];

// بتترجم الرساله حسب اللغه الحاليه (المحفوظه فى localStorage)
export function translateServerMessage(message) {
  if (!message || typeof message !== "string") return message;
  let lang = "ar";
  try {
    lang = localStorage.getItem("lang") || "ar";
  } catch {
    /* لو localStorage مش متاح نستخدم العربى */
  }
  // فى الانجليزى الرساله اصلا انجليزى
  if (lang !== "ar") return message;
  if (AR[message]) return AR[message];
  for (const [re, fn] of AR_PATTERNS) {
    const m = message.match(re);
    if (m) return fn(m);
  }
  return message;
}
