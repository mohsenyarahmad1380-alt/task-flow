# خلاصه وضعیت کار

## هدف
بازنویسی پروتوتایپ تک‌فایلی «مسیر من» روی معماری React + TypeScript + Vite با ظاهر وفادار به پروتوتایپ و رفع مشکلات آن (XSS، فرم‌ها، مودال، انتخاب تاریخ شمسی).

## انجام‌شده
- ریپازیتوری به GitHub وصل است: https://github.com/mohsenyarahmad1380-alt/task-flow (شاخه main، همه کامیت‌ها push شده)
- اسکافولد Vite + React 19 + TS + Tailwind v4؛ پروتوتایپ قدیمی به `prototype/index.html` منتقل شد
- لایه دامنه: `src/domain/progress.ts`، `src/lib/jalali.ts` (تبدیل شمسی پورت‌شده)، `dates.ts` (روز منطقی)، `mockData.ts`، `format.ts` (`fa`, `cn`)
- Store: `src/store/useAppStore.ts` با Zustand + persist (کلید `taskflow_react_v1`، فقط tasks/goals/settings ذخیره می‌شود)
- پوسته: Sidebar (۵ ناوبری + کارت وضعیت امروز)، Header (جستجو، DatePicker شمسی، دکمه کار جدید)
- هر ۵ ویو کامل: داشبورد تسک‌ها (۴ متریک، بنر معوقه، لیست/آیتم، مودال با RHF+zod+Radix)، تقویم شمسی، نمودارها (Bar + دو Doughnut)، اهداف (+مودال و آرشیو)، تنظیمات (ساعت مرز روز، بازنشانی/پاک‌سازی با پیام داخلی جای alert)
- UI primitives در `src/components/ui/` و README.md
- ویو تقویم روی گرید آماده `JalaliMonthGrid` از `@aliasadollahi/jalali-datepicker` سوار شد (renderDay برای بج‌های کاری/روزانه، onDayClick برای پرش به روز، تم با متغیرهای `--jdp-*`)

## تصمیم‌ها
- ظاهر/پالت/متن‌ها عیناً از پروتوتایپ؛ اعداد فارسی با `fa()`
- `src/lib/jalali.ts` مطابق الگوریتم استاندارد jalaali-js پیاده شده (نسخه پروتوتایپ در `d2g`/`jalCal`/`d2j` غلط داشت و باعث کرش `toJalali` و صفحه سفید می‌شد)؛ صحت با تقویم ICU برای هر روز ۲۰۲۰–۲۰۳۵ چک شد
- تاریخ‌ها ISO میلادی `yyyy-mm-dd`؛ تبدیل فقط با `lib/jalali` و `lib/dates` (بدون UTC)
- `ui` در persist ذخیره نمی‌شود؛ state مودال‌ها داخل `ui` است
- Tailwind v4 بدون فایل config (توکن‌ها در `@theme` داخل `src/index.css`)؛ TS 7 دیگر `baseUrl` نمی‌پذیرد
- `npm run build` = `tsc --noEmit && vite build`؛ typecheck و build هر مرحله پیش از کامیت سبز بوده

## باقی‌مانده (گام‌های بعدی)
- اجرای `npm run dev` توسط کاربر و بررسی دستی UI/رفتار
- ورودی/خروجی JSON برای پشتیبان‌گیری واقعی (به‌جای localStorage تنها)
- مدیریت هدف: ویرایش، حذف، مشاهده/بازگرداندن آرشیو
- تست‌های Vitest برای `domain/progress` و `lib/jalali` (نصب vitest انجام نشده)
- در صورت نیاز بعدی: بک‌اند/دیتابیس (Supabase یا Node+SQLite) پشت یک interface مخزن
