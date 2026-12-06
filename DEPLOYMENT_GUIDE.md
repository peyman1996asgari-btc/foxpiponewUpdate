# DEPLOYMENT_GUIDE
1. ZIP را استخراج کنید؛ محتوای پوشهٔ FoxPipo_v0.17.1 را روی شاخهٔ main مخزن کپی کنید (جایگزین فایل‌های قبلی؛ فایل‌های .github و android حفظ شده‌اند).
2. در ریشه: `python3 tools/check.py` باید OK بدهد.
3. `git add -A && git commit -m "v0.17.1"` سپس Push (فقط با تأیید خودتان).
4. GitHub Pages بدون تغییر؛ بعد از استقرار یک‌بار صفحه را Hard Refresh کنید (cache سرویس‌ورکر foxpipo-v0.17.1).
5. APK: workflow موجود بدون تغییر.
6. حالت توسعه: آدرس با ?dev (خاموش: ?dev=0).

## بارگذاری ZIP با workflow (zip-import.yml)
1. یک‌بار: Settings → Actions → General → Workflow permissions → Read and write + گزینهٔ «Allow GitHub Actions to create and approve pull requests».
2. فایل workflow را (فقط یک‌بار، دستی) در .github/workflows/ مخزن بگذارید.
3. ZIP را با Add file → Upload files در پوشهٔ incoming/ آپلود کنید (یا Actions → Import ZIP release → Run workflow).
4. workflow ZIP را باز و با check.py کنترل می‌کند، روی شاخهٔ جدید import/<نسخه>-<شماره> می‌گذارد و Pull Request باز می‌کند؛ بعد از بررسی خودتان Merge کنید.
5. .git و .github هرگز تغییر نمی‌کنند؛ به main مستقیم Push نمی‌شود.
