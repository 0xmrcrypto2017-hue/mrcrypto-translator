# ساخت فایل APK ترجمه‌گر مستر کریپتو (MrCrypto Translator v3.1.0)

این پروژه یک پروژه کامل و آماده ساخت **Android Studio / Gradle** برای اپلیکیشن **ترجمه‌گر مستر کریپتو v3.1.0** است. فایل‌های وب‌اپ به صورت کامل و آفلاین داخل `app/src/main/assets/www/` قرار گرفته‌اند.

---

## روش اول (سریع‌ترین — حدود ۲ دقیقه بدون نیاز به Android Studio): GitHub Actions

1. یک مخزن (Repository) رایگان و جدید در [GitHub](https://github.com/new) بسازید.
2. تمام فایل‌ها و پوشه‌های داخل این فایل ZIP (از جمله پوشه مخفی `.github/workflows/build-apk.yml`) را در مخزن آپلود و **Commit** کنید.
3. وارد تب **Actions** در مخزن گیت‌هاب شوید.
4. روی اجرای **Build MrCrypto Translator APK** کلیک کنید (اگر به صورت خودکار شروع نشد، دکمه **Run workflow** را بزنید).
5. پس از پایان ساخت (حدود ۲ تا ۳ دقیقه)، در بخش **Artifacts** فایل **`MrCryptoTranslator-debug.apk`** را دانلود کنید.
6. فایل APK را به گوشی اندروید منتقل کرده و نصب کنید.

> **نکته:** در صورت آپلود از طریق مرورگر، حتماً مطمئن شوید پوشه `.github/workflows/build-apk.yml` نیز آپلود شده است (یا با Git/GitHub Desktop Push کنید).

---

## روش دوم: ساخت با Android Studio

1. نرم‌افزار **Android Studio** (نسخه Hedgehog یا جدیدتر) را باز کنید.
2. گزینه **Open** را بزنید و پوشه استخراج‌شده `MrCryptoTranslator-Android` را انتخاب کنید.
3. منتظر بمانید تا **Gradle Sync** تمام شود.
4. از منوی بالا مسیر زیر را انتخاب کنید:
   `Build → Build Bundle(s) / APK(s) → Build APK(s)`
5. پس از اتمام ساخت، فایل `app-debug.apk` در مسیر زیر ساخته می‌شود:
   `app/build/outputs/apk/debug/app-debug.apk`

---

## امکانات نسخه اندروید v3.1.0
- اجرای آفلاین رابط کاربری کامل داخل `WebView` بومی
- پشتیبانی از **۱۰ زبان رابط کاربری** (فارسی، انگلیسی، عربی، ترکی، کردی سورانی، آلمانی، فرانسوی، روسی، چینی، اسپانیایی) با تغییر خودکار RTL/LTR
- **۱۰ تم رنگی** با هماهنگی خودکار نوار وضعیت و نوار ناوبری اندروید
- **۴۸ زبان ترجمه** شامل کردی (سورانی و کرمانجی) و زبان‌های ترکی (ترکی استانبولی، آذربایجانی، ازبکی، قزاقی، ترکمنی، قرقیزی، اویغوری، تاتاری)
- **۸ لحن ترجمه** و **۱۰ حوزه تخصصی** (کریپتو/وب۳، مالی/ترید، برنامه‌نویسی، حقوقی، پزشکی، بازاریابی و…)
- کلید **اعراب‌گذاری** (دیئاکریتیک)، تغییر **فونت و اندازه متن**
- تنظیمات **OpenRouter API** (کلید، مدل دلخواه، تست اتصال)
- **ورودی صوتی (`🎤`)** با درخواست مجوز `RECORD_AUDIO` در زمان اجرا + `WebChromeClient.onPermissionRequest`
- **تبدیل متن به گفتار (TTS)** با انتخاب صدای **مرد/زن** و اسلایدر **سرعت**
- **تاریخچه ترجمه‌ها** با جستجو، بازیابی و حذف
- پشتیبانی از **Android Share Sheet (`ACTION_SEND`)**: اشتراک‌گذاری متن از تلگرام، واتساپ، کروم، اینستاگرام و هر اپ دیگر مستقیم به کادر ترجمه!

---

## English Guide: Build `MrCryptoTranslator-debug.apk`

### Option 1: GitHub Actions (No Android Studio needed, ~2–3 min)
1. Create a new free repository on GitHub.
2. Upload/push all contents of this project folder (including `.github/workflows/build-apk.yml`).
3. Open the **Actions** tab and wait for **Build MrCrypto Translator APK** to finish (or trigger it manually with **Run workflow**).
4. Under **Artifacts**, download **`MrCryptoTranslator-debug.apk`**.
5. Transfer and install the APK on your Android device.

### Option 2: Android Studio
1. Open **Android Studio** and select **Open** → choose the extracted `MrCryptoTranslator-Android` folder.
2. Let Gradle sync finish (JDK 17 & Android SDK 34).
3. Select **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
4. Find the compiled APK at `app/build/outputs/apk/debug/app-debug.apk`.
