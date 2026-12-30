<div dir="rtl">

# اطلس سرزمین میانه ۴.۱۴

**[باز کردن اطلس در مرورگر](https://hosseinronaghi.github.io/Middle-Earth-Atlas/)** · [جهان‌شناسی](https://hosseinronaghi.github.io/Middle-Earth-Atlas/#cosmos) · [سرگذشت‌ها](https://hosseinronaghi.github.io/Middle-Earth-Atlas/#stories/lives) · [جنگ‌ها](https://hosseinronaghi.github.io/Middle-Earth-Atlas/#wars)

[اندروید کامل](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/download/v4.14.0/Middle-Earth-Atlas-4.14-Full.apk) · [دانلود ZIP وب](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/releases/download/v4.14.0/Middle-Earth-Atlas-4.14-Web.zip) · [تغییرات و محدودیت‌ها](RELEASE-4.14.md) · [راهنمای هاست](web/README.txt)

جهان‌شناسی، جنگ‌ها و سرگذشت‌ها از خانه و منوی اصلی در دسترس‌اند. برای رفتن به جنگ روهیریم از نشانی‌های زیر در انتهای آدرس برنامه استفاده کنید.

- `#wars/rohirrim` برای جنگ هلم و وولف
- `#cinema/rohirrim` برای انیمیشن سال ۲۰۲۴
- `#wars/isengard` برای جنگ زمان تئودن
- `#cosmos` برای فهرست جهان‌شناسی
- `#stories/lives` برای ۵۰ سرگذشت

در شناسنامه‌ها تصویرسازی با هوش مصنوعی، تصویر بازیگر و قاب اقتباس از هم تفکیک شده‌اند. بعضی تصاویر گروهی یا تبلیغاتی‌اند. هر جا عکس، تاریخ، شمارهٔ قسمت یا مرجع کافی در دسترس نبوده، محدودیت اطلاعات نشان داده شده است. این پروژهٔ هواداری مستقل است و حقوق آثار و تصاویر متعلق به صاحبان آن‌هاست.

### فایل‌ها و انتشار سایت

[سورس وب](web/) · [سورس اندروید](android/) · [فایل‌های فعال سایت](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/tree/gh-pages) · [مشخصات نسخهٔ آنلاین](https://hosseinronaghi.github.io/Middle-Earth-Atlas/atlas-release.json) · [وضعیت انتشار خودکار](https://github.com/Hosseinronaghi/Middle-Earth-Atlas/actions/workflows/pages.yml)

برای توسعه، فایل‌های پوشهٔ `web/` را در شاخهٔ اصلی ویرایش کنید. [فرایند انتشار](.github/workflows/pages.yml) محتوای همین پوشه را از آخرین نسخهٔ پایدار GitHub Releases به شاخهٔ `gh-pages` منتقل می‌کند. تغییرات آزمایشی شاخهٔ اصلی پیش از انتشار رسمی وارد سایت نمی‌شوند. برای نسخه‌هایی که رویداد انتشار را فعال نمی‌کنند، بررسی دوره‌ای هر سه ساعت در نظر گرفته شده است.

</div>
 
## Source and verification

The web/ directory contains the PWA, Persian content, fonts and full-size media. Android uses the same sources, with JavaScript transformed for older WebViews and compatibility helpers added by android/prepare414.cjs. Android package `ir.raha.middleearthatlas.v43`, version code 41400.

To restore the published signed APK and reproduce the web download, run from a clean checkout with Python 3. No signing key is needed for verification.

```bash
python3 release-tools/restore414.py Middle-Earth-Atlas-4.14-Full.apk
python3 release-tools/web44.py Middle-Earth-Atlas-4.14-Web.zip
sha256sum -c dist/v4.14.0/SHA256SUMS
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

Run `node tests/stories414.cjs` to validate the stories and `python3 -m http.server 8104 --directory web` to browse locally. See the 4.14 workflow for the complete package comparison.
