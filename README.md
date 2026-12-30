<div dir="rtl">

# اطلس سرزمین میانه ۴.۱۳ • پیش‌نمایش کامل

**[دانلود APK کامل](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/download/v4.13.0-preview/Middle-Earth-Atlas-4.13-Full.apk)** · **[دانلود زیپ وب برای هاست](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/download/v4.13.0-preview/Middle-Earth-Atlas-4.13-Preview-Web.zip)**

در بخش «داستان‌ها» می‌توانید **۵۰ سرگذشت** و **۱۰ فصل جهان‌شناسی** را بخوانید. از شناسنامهٔ هر یک از این ۵۰ شخصیت هم می‌توانید به داستان او بروید. متن سرگذشت‌ها قابل جست‌وجو است.

- **اندروید ۸ به بالا** — فایل Full با تصاویر اصلی و با شناسه و گواهی نسخهٔ ۴.۱۲ عرضه شده است. پیش از به‌روزرسانی از یادداشت‌ها و نشان‌ها پشتیبان بگیرید. نصب نسخهٔ سبک روی ۴.۱۲ در شبیه‌ساز اندروید ۹ آزمایش شده است. نسخهٔ کامل روی دستگاه فیزیکی آزمایش نشده است.
- **وب** — فایل ZIP وب را در پوشه‌ای روی هاست با HTTPS استخراج کنید. فایل index.html در ریشهٔ بسته قرار دارد.
- این نسخه پیش‌نمایش است. برخی اطلاعات تاریخی و منابع ایستگاه‌ها همچنان نیاز به بررسی دارند. [نسخهٔ پایدار ۴.۱۲](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/tag/v4.12.0)

[راهنمای هاست و موارد باز](web/README.txt) · [بررسی صحت فایل‌ها](dist/v4.13.0-preview/SHA256SUMS)

۱٬۰۳۱ مدخل، ۶۱۳ شخصیت با پرتره، ۲۷۳ مکان، ۱٬۶۵۸ رویداد و روایت، ۵۱ شجره‌نامه، ۱۲ نقشه، ۵۱ مسیر با ۲۹۴ ایستگاه، ۱۸ پروندهٔ سینمایی و ۲۴ قسمت سریال و ۲٬۶۵۳ تصویر گالری. با جست‌وجوی نام فارسی یا انگلیسی پرونده را باز کنید. برای مرور یک نمونه از مسیرهای تاریخی، در گاه‌شمار سال ۳۰۱۹ دوران سوم را انتخاب کنید.

در شناسنامه‌ها تصویرسازی با هوش مصنوعی، تصویر بازیگر و قاب اقتباس از هم تفکیک شده‌اند. بعضی تصاویر گروهی یا تبلیغاتی‌اند. هر جا عکس، تاریخ، شمارهٔ قسمت یا مرجع کافی در دسترس نبوده، محدودیت اطلاعات نشان داده شده است. این پروژهٔ هواداری مستقل است و حقوق آثار و تصاویر متعلق به صاحبان آن‌هاست.

</div>
 
## Source and verification

The web/ directory contains the PWA, Persian content, fonts and full-size media. Android uses the same sources, with JavaScript transformed for older WebViews and compatibility helpers added by android/prepare413.cjs. Android package `ir.raha.middleearthatlas.v43`, version code 41292.

To restore the published signed APK and reproduce the web download, run from a clean checkout with Python 3. No signing key is needed for verification.

```bash
python3 release-tools/restore413.py Middle-Earth-Atlas-4.13-Full.apk
python3 release-tools/web44.py Middle-Earth-Atlas-4.13-Preview-Web.zip
sha256sum -c dist/v4.13.0-preview/SHA256SUMS
```

For a new Android build, install Node.js 22, npm, JDK, zip, Python 3, Android platform 35 and build-tools 35.0.0. Use your own keystore on a clean device. A different certificate cannot update the distributed app.

```bash
export SDK_JAR="$ANDROID_HOME/platforms/android-35/android.jar"
export TOOLS="$ANDROID_HOME/build-tools/35.0.0"
export KEYSTORE="/absolute/path/to/your-keystore.p12"
read -rs -p 'Signing password: ' KEYPASS
export KEYPASS
export OUT="$PWD/atlas-local.apk"
python3 src/offline.py
bash android/build.sh
unset KEYPASS
```

Run `node tests/stories413.cjs` to validate the stories and `python3 -m http.server 8104 --directory web` to browse locally. See the 4.13 workflow for the complete package comparison.
