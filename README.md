<div dir="rtl">

# اطلس سرزمین میانه ۴.۱۲.۰

دانشنامهٔ فارسی دنیای تالکین برای اندروید ۸ به بالا و مرورگرهای رایانه و موبایل

**[دانلود مستقیم APK](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/download/v4.12.0/Middle-Earth-Atlas-4.12.0.apk)** · **[نسخهٔ وب نصب‌شونده برای هاست](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/download/v4.12.0/Middle-Earth-Atlas-Web-4.12.0.zip)**

[تغییرات ۴.۱۲](RELEASE-4.12.md) · [نسخهٔ قبلی](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/tag/v4.11.0) · [راهنمای هاست](web/README.txt)

## نصب و استفاده

- روی اندروید، فایل APK را روی نسخهٔ ۴.۳، ۴.۴، ۴.۵، ۴.۶، ۴.۷، ۴.۸، ۴.۹، ۴.۱۰ یا ۴.۱۱ همین مخزن نصب کنید. شناسه و گواهی امضا حفظ شده‌اند. برای انتقال از ۴.۲ ابتدا در نسخهٔ قبلی از اطلاعات شخصی پشتیبان بگیرید.
- برای وب، بستهٔ وب را در پوشه‌ای مانند public_html/atlas/ استخراج کنید. index.html در ریشهٔ آن قرار دارد. نشانی پوشه را با HTTPS باز کنید. در تنظیمات برنامه راهنمای نصب و بسته‌های آفلاین در دسترس‌اند.
- برای انتقال یادداشت‌ها، پوشه‌ها و نشان‌ها بین نسخه‌ها از پشتیبان JSON استفاده کنید. اطلاعات شخصی به‌طور خودکار بین دستگاه‌ها همگام نمی‌شود.

## محتوای اطلس

۱٬۰۳۱ مدخل، ۶۱۳ شخصیت با پرتره، ۲۷۳ مکان، ۱٬۶۵۸ رویداد و روایت، ۵۱ شجره‌نامه، ۱۲ نقشه، ۵۱ مسیر با ۲۹۴ ایستگاه، ۱۸ پروندهٔ سینمایی و ۲۴ قسمت سریال و ۲٬۶۵۳ تصویر گالری. با جست‌وجوی نام فارسی یا انگلیسی پرونده را باز کنید. برای مرور یک نمونه از مسیرهای تاریخی، در گاه‌شمار سال ۳۰۱۹ دوران سوم را انتخاب کنید.

در شناسنامه‌ها تصویرسازی با هوش مصنوعی، تصویر بازیگر و قاب اقتباس از هم تفکیک شده‌اند. بعضی تصاویر گروهی یا تبلیغاتی‌اند. هر جا عکس، تاریخ، شمارهٔ قسمت یا مرجع کافی در دسترس نبوده، محدودیت اطلاعات نشان داده شده است. این پروژهٔ هواداری مستقل است و حقوق آثار و تصاویر متعلق به صاحبان آن‌هاست.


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
export OUT="$PWD/Middle-Earth-Atlas-4.12.0.apk"
python3 src/offline.py
bash android/build.sh
python3 tests/package.py "$OUT"
```

Set `ECJ` to an Eclipse compiler JAR path to use it instead of javac. The shipped build uses ECJ and Android build-tools 35.0.0. To recover the already signed 4.12.0 binary without a keystore, use `python3 release-tools/patch412.py /tmp/Middle-Earth-Atlas-4.12.0.apk`. This verifies both SHA-256 digests.

## Browser checks

Use a modern Node.js release, Playwright and Chromium. For local browsing use `python3 -m http.server 8104 --directory web`.

```bash
npm install --no-save playwright
npx playwright install chromium
export CHROME="$(node -p "require('playwright').chromium.executablePath()")"
node tests/validate412.cjs
node tests/atlas412.cjs
SW=1 node tests/offline412.cjs
```

Android package `ir.raha.middleearthatlas.v43`, version code `41200`. SHA-256 is listed in [SHA256SUMS](dist/v4.12.0/SHA256SUMS).

To create the host-ready Web ZIP after generating the offline index, run `python3 release-tools/web44.py /tmp/Middle-Earth-Atlas-Web-4.12.0.zip`. The 4.12 test starts and stops a loopback server automatically.
