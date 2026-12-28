# Egypt Store (shop1)

**English** | [العربية](#العربية)

An online store for the Egyptian market, in Arabic and English, with prices in EGP and USD.

- **Live site:** https://shop1-store.vercel.app
- **Backend repository:** [E-commerce-backend-training-one](https://github.com/aydarouska/E-commerce-backend-training-one)

## Try the store with the demo account

Anyone can browse the products without an account. The **cart, checkout, payments and orders only work after you log in**, so use this demo account to try them:

| Email | Password |
| --- | --- |
| `demo@example.com` | `demo1234` |

1. Open the [login page](https://shop1-store.vercel.app/login) and enter the email and password above.
2. Open any product and add it to the cart.
3. Go to the cart, then to checkout. Fill in the shipping form with made-up details.
4. Choose a payment method and place the order.
5. Follow the order from the **My orders** page. You can cancel it there too.

### Testing the payment

Card and Vodafone Cash payments run on Paymob in **test mode**, so no real money is taken. Use Paymob's test details:

| Method | Test details |
| --- | --- |
| Card | Number `5123456789012346`, name `Test Account`, expiry `01/39`, CVV `123` |
| Wallet (Vodafone Cash) | Number `01010101010`, MPIN `123456`, OTP `123456` |

InstaPay and bank transfer are manual: the customer transfers the amount and uploads a receipt. **Do not send real money while testing.**

> **Note:** everyone who reads this page shares the demo account. Do not enter your real name, address, phone number or card. It is a normal customer account with no access to the admin dashboard.

## Features

- Arabic and English, with right-to-left and left-to-right layouts
- Prices in EGP and USD
- Product categories, search and product pages
- Cart saved to the user's account
- Checkout with card, Vodafone Cash, InstaPay and bank transfer
- Order tracking and cancellation
- Admin dashboard for products, orders, users and settings

## Built with

React, Redux Toolkit, React Router, Tailwind CSS, Bootstrap, Axios and Vite.

## Run it on your computer

You need Node.js, and the [backend](https://github.com/aydarouska/E-commerce-backend-training-one) running on your computer.

1. Install the packages:

   ```bash
   npm install
   ```

2. Copy the example settings file:

   ```bash
   cp .env.example .env
   ```

3. Start the site:

   ```bash
   npm run dev
   ```

4. Open http://localhost:5173/E-commerce-frontend-training-one/

The demo account above is on the live site. On your own computer, create an account from the register page.

## License

All rights reserved. The code is public for viewing only and may not be used or copied without permission. See [LICENSE](LICENSE).

---

<div dir="rtl">

## العربية

متجر إلكتروني للسوق المصري، بالعربي والإنجليزي، والأسعار بالجنيه المصري والدولار.

- **الموقع:** https://shop1-store.vercel.app
- **مستودع الباك إند:** [E-commerce-backend-training-one](https://github.com/aydarouska/E-commerce-backend-training-one)

### جرّب المتجر بالحساب التجريبي

أي حد يقدر يتفرج على المنتجات من غير حساب. لكن **السلة وإتمام الطلب والدفع والطلبات مش بيشتغلوا غير بعد تسجيل الدخول**، فاستخدم الحساب التجريبي ده عشان تجربهم:

| الإيميل | الباسورد |
| --- | --- |
| `demo@example.com` | `demo1234` |

1. افتح [صفحة تسجيل الدخول](https://shop1-store.vercel.app/login) واكتب الإيميل والباسورد اللي فوق.
2. افتح أي منتج وضيفه للسلة.
3. ادخل على السلة وبعدها إتمام الطلب، واملا بيانات الشحن ببيانات وهمية.
4. اختار طريقة الدفع وأكد الطلب.
5. تابع الطلب من صفحة **طلباتي**، وتقدر تلغيه من هناك كمان.

#### تجربة الدفع

الدفع بالكارت وفودافون كاش شغال على Paymob في **وضع التجربة**، يعني مفيش فلوس حقيقية بتتسحب. استخدم بيانات Paymob التجريبية:

| الطريقة | بيانات التجربة |
| --- | --- |
| كارت | الرقم `5123456789012346`، الاسم `Test Account`، الانتهاء `01/39`، CVV `123` |
| محفظة (فودافون كاش) | الرقم `01010101010`، MPIN `123456`، OTP `123456` |

إنستاباي والتحويل البنكي يدوي: العميل بيحول المبلغ ويرفع صورة الإيصال. **ماتحولش فلوس حقيقية وإنت بتجرب.**

> **ملحوظة:** الحساب التجريبي مشترك بين كل اللي بيقروا الصفحة دي، فماتكتبش اسمك أو عنوانك أو موبايلك أو كارتك الحقيقي. وهو حساب عميل عادي مالوش أي صلاحية على لوحة التحكم.

### المميزات

- عربي وإنجليزي، واتجاه الصفحة بيتغير مع اللغة
- الأسعار بالجنيه المصري والدولار
- تصنيفات وبحث وصفحة لكل منتج
- سلة محفوظة على حساب المستخدم
- الدفع بالكارت وفودافون كاش وإنستاباي والتحويل البنكي
- متابعة الطلبات وإلغاؤها
- لوحة تحكم للأدمن لإدارة المنتجات والطلبات والمستخدمين والإعدادات

### التقنيات المستخدمة

React و Redux Toolkit و React Router و Tailwind CSS و Bootstrap و Axios و Vite.

### تشغيل المشروع على جهازك

محتاج Node.js، ومحتاج [الباك إند](https://github.com/aydarouska/E-commerce-backend-training-one) يكون شغال على جهازك.

1. نزّل المكتبات:

   ```bash
   npm install
   ```

2. انسخ ملف الإعدادات:

   ```bash
   cp .env.example .env
   ```

3. شغّل الموقع:

   ```bash
   npm run dev
   ```

4. افتح http://localhost:5173/E-commerce-frontend-training-one/

الحساب التجريبي اللي فوق موجود على الموقع الأونلاين. على جهازك اعمل حساب جديد من صفحة التسجيل.

### الرخصة

جميع الحقوق محفوظة. الكود معروض للاطلاع فقط، وممنوع نسخه أو استخدامه من غير إذن. التفاصيل في ملف [LICENSE](LICENSE).

</div>
