<div dir="rtl">

# اطلس سرزمین میانه ۴.۲۰

**[اطلس در دورین](https://durin.ir/)** · **[باز کردن اطلس در مرورگر](https://hosseinronaghi.github.io/Middle-Earth-Atlas/)** · [جهان‌شناسی](https://hosseinronaghi.github.io/Middle-Earth-Atlas/#cosmos) · [شخصیت‌ها](https://hosseinronaghi.github.io/Middle-Earth-Atlas/#people/full) · [جنگ‌ها](https://hosseinronaghi.github.io/Middle-Earth-Atlas/#wars)

[مرکز دریافت](https://durin.ir/#downloads) · [اندروید کامل](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/download/v4.20.0/Middle-Earth-Atlas-4.20-Full.apk) · [دانلود ZIP وب](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/download/v4.20.0/Middle-Earth-Atlas-4.20-Web.zip) · [تغییرات و محدودیت‌ها](RELEASE-4.20.md) · [راهنمای هاست](web/README.txt)

در شناسنامهٔ هر شخصیت متن را به پایین دنبال کنید یا از فهرست مطالب به بخش دلخواه بروید. ۱۵۰ شخصیت سرگذشت چندبخشی دارند. روی واژه‌های رنگی بزنید تا معنی آن‌ها را در همان صفحه ببینید. در بخش جنگ‌ها نام هر فرد کنار نقش او به شناسنامه پیوند دارد.

- `#wars/rohirrim` برای جنگ هلم و وولف
- `#cinema/rohirrim` برای انیمیشن سال ۲۰۲۴
- `#wars/isengard` برای جنگ زمان تئودن
- `#cosmos` برای فهرست جهان‌شناسی
- `#people/full` برای فیلتر ۱۵۰ سرگذشت چندبخشی
- `#item/2/life` برای زندگی گندالف در شناسنامه‌اش
- `#cosmos/questions` برای جست‌وجوی پرسش‌های شخصیت‌ها و جهان‌شناسی

در شناسنامه‌ها تصویرسازی با هوش مصنوعی، تصویر بازیگر و قاب اقتباس از هم تفکیک شده‌اند. بعضی تصاویر گروهی یا تبلیغاتی‌اند. هر جا عکس، تاریخ، شمارهٔ قسمت یا مرجع کافی در دسترس نبوده، محدودیت اطلاعات نشان داده شده است. این پروژهٔ هواداری مستقل است و حقوق آثار و تصاویر متعلق به صاحبان آن‌هاست.

### فایل‌ها و انتشار سایت

[سورس وب](web/) · [سورس اندروید](android/) · [فایل‌های فعال سایت](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/tree/gh-pages) · [مشخصات نسخهٔ آنلاین](https://hosseinronaghi.github.io/Middle-Earth-Atlas/atlas-release.json) · [وضعیت انتشار خودکار](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/actions/workflows/pages.yml)

برای توسعه، فایل‌های پوشهٔ `web/` را در شاخهٔ اصلی ویرایش کنید. [فرایند انتشار](.github/workflows/pages.yml) محتوای همین پوشه را از آخرین نسخهٔ پایدار GitHub Releases به شاخهٔ `gh-pages` منتقل می‌کند. دامنهٔ دورین از پوشهٔ وب شاخهٔ اصلی در کلادفلر به‌روز می‌شود و انتشار گیت‌هاب پیجز از آخرین نسخهٔ پایدار انجام می‌شود. برای نسخه‌هایی که رویداد انتشار را فعال نمی‌کنند، بررسی دوره‌ای هر سه ساعت در نظر گرفته شده است.

</div>
 
## Source and verification

For 4.20 run `node tests/edition420.cjs --names` after changing any catalog name or ID. This builds the inline search index. Run `node tests/edition420.cjs` to validate references and section coverage. The web build defers map rendering, film details and the narrative revisions until the corresponding route opens. Full Android includes all these modules locally. Do not edit the hashed bundles by hand.


Run `python3 src/offline.py` after editing web sources or `src/template420.html`. This builds fingerprinted JS and CSS in source order, writes the site entry point and regenerates the verified offline inventory. Commit these outputs together. The Android launcher displays **Lord Of The Rings**. The existing app ID and update certificate are unchanged.


The web/ directory contains the PWA, Persian content, fonts and full-size media. Android uses the same sources, with JavaScript transformed for older WebViews and compatibility helpers added by android/prepare420.cjs. Android package `ir.raha.middleearthatlas.v43`, version code 42000.

To restore the published signed APK and reproduce the web download, run from a clean checkout with Python 3, Node.js 22 and npm. No signing key is needed for verification.

```bash
(cd android && npm ci --no-audit --no-fund --ignore-scripts)
python3 release-tools/restore420.py Middle-Earth-Atlas-4.20-Full.apk
python3 release-tools/web44.py Middle-Earth-Atlas-4.20-Web.zip
sha256sum -c dist/v4.20.0/SHA256SUMS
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

Run `node tests/stories417.cjs` to validate the stories and `python3 -m http.server 8104 --directory web` to browse locally. See the 4.20 workflow for the complete package comparison.


Run the browser checks with Playwright for Python and Chromium installed, using `python tests/reading420.py`. Set `ATLAS_CHROME` to use a local Chromium executable.

For the 4.20 content and layout sweep run `python3 tests/routes420.py`. This opens the generated app and checks profiles, destinations, journeys, chapters, battle analyses, and navigation in batches. The 4.17 test covers the legacy layer only.
