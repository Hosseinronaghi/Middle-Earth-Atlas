<div dir="rtl">

# اطلس سرزمین میانه ۴.۳.۰

دانشنامهٔ فارسی و آفلاین جهان تالکین برای اندروید ۸ و بالاتر.

**[دانلود مستقیم APK · حدود ۲۳۱ مگابایت](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/download/v4.3.0/Middle-Earth-Atlas-4.3.0.apk)**

[تغییرات نسخه](RELEASE-4.3.md) · [نسخهٔ پیشین ۴.۲.۰](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/tag/v4.2.0)

برنامه کنار نسخهٔ ۴.۲ نصب می‌شود. پیش از حذف نسخهٔ قبلی، در تنظیمات آن از «پشتیبان شخصی» یک فایل JSON بگیرید، در نسخهٔ تازه آن را بازیابی کنید و نشان‌ها را بررسی کنید.

## محتوای بسته

- ۱٬۰۱۲ مدخل، ۵۹۳ پرترهٔ اطلس، ۲۷۳ مکان، ۴۳ شجره‌نامه، ۱۲ نقشه و ۴۰ مسیر
- ۲٬۵۰۶ تصویر گالری با منبع و دسته‌بندی، جدا از ۱۰۴ نمایهٔ بازیگران
- ۱۲۳ تصویر متمایز برای ۱۰۰ شخصیت در شش فیلم پیتر جکسون و دو فصل نخست حلقه‌های قدرت
- مرور پیوندهای غیرخانوادگی، اشیا، گروه‌ها، خویشاوندی، گاه‌شمار و نمایهٔ فصل‌ها
- پوشه‌ها، تاریخچه، یادداشت‌ها و تولید کارت تصویری روی دستگاه

پوشش داده‌های تاریخی و نقش‌های فرعی در همهٔ مدخل‌ها یکسان نیست. نبود اطلاعات به معنی نبود یک رابطه یا نقش نیست. در شناسنامه‌ها تصویرسازی با هوش مصنوعی از عکس بازیگر و قاب اقتباس تفکیک شده است. بعضی نماها گروهی‌اند یا به کل یک مجموعه‌فیلم مربوط‌اند. منابع و نشانی‌های تصاویر در پرونده‌ها و داده‌های برنامه ثبت شده‌اند. این پروژهٔ هواداری مستقل است و ادعای مالکیت بر تصاویر و آثار اصلی ندارد.

</div>

## Source layout

- `web/` contains the complete offline application as shipped, including human-readable JavaScript, HTML, CSS, data, fonts, portraits, actor profiles and full/thumbnail images.
- `android/` contains the Activity, inset handling, read-only PNG sharing provider, manifest, icon and build script.
- `src/` contains the offline asset index generator and data inspection scripts.
- `tests/` contains browser, data and package checks. WebView simulations do not replace a physical Android test.
- `dist/` and `release-tools/` reconstruct the exact signed release for publication. They are optional for building the source. No signing secrets are committed.

## Build from source

Use Linux with a JDK, Python 3, zip, Android platform 35 and Android SDK build-tools 35.0.0. From the repository root, set `ANDROID_HOME` and supply a private signing keystore. A new certificate cannot update a previously installed APK signed by another publisher. For local development use a different package suffix and update the provider authority accordingly, or use a clean test device.

```bash
export SDK_JAR="$ANDROID_HOME/platforms/android-35/android.jar"
export TOOLS="$ANDROID_HOME/build-tools/35.0.0"
export KEYSTORE="/absolute/path/to/your-keystore.p12"
read -rs -p 'Signing password: ' KEYPASS
export KEYPASS
export OUT="$PWD/Middle-Earth-Atlas-4.3.0.apk"
python3 src/offline.py
bash android/build.sh
python3 tests/package.py "$OUT"
```

Set `ECJ` to an Eclipse compiler JAR path to use it instead of javac. The shipped build uses ECJ and Android build-tools 35.0.0. To recover the already signed 4.3.0 binary without a keystore, use `python3 release-tools/patch.py /tmp/Middle-Earth-Atlas-4.3.0.apk`. This verifies both SHA-256 digests.

## Browser checks

Use a modern Node.js release, Playwright and Chromium. For local browsing use `python3 -m http.server 8104 --directory web`.

```bash
npm install --no-save playwright
npx playwright install chromium
export CHROME="$(node -p "require('playwright').chromium.executablePath()")"
node tests/atlas43.cjs web
node tests/container.cjs web
node tests/coverage.cjs
node tests/portraits.cjs
node tests/gallery41.cjs
node tests/upgrade.cjs 43
```

Android package `ir.raha.middleearthatlas.v43`, version code `40300`. SHA-256 is listed in [SHA256SUMS](dist/v4.3.0/SHA256SUMS).
