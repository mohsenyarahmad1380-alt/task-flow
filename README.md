# مسیر من (Task Flow)

سامانه مدیریت هوشمند اهداف و فعالیت‌های روزانه با تقویم شمسی، نمودار پیشرفت و روز منطقی (مرز ساعت بامداد).

پیاده‌سازی React + TypeScript + Vite از پروتوتایپ تک‌فایلی اولیه که در `prototype/index.html` نگهداری می‌شود.

## اجرا

نیازمندی: Node 18+ (تست‌شده روی Node 22)

```bash
npm install      # نصب وابستگی‌ها
npm run dev      # اجرای سرور توسعه (http://localhost:5173)
npm run build    # typecheck + ساخت خروجی در dist/
npm run preview  # نمایش خروجی ساخته‌شده
npm run typecheck
```

## استک

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (توکن‌های رنگ پروتوتایپ در `src/index.css` با `@theme`)
- Zustand + persist روی `localStorage` (کلید `taskflow_react_v1`)
- react-hook-form + zod برای فرم‌ها، Radix Dialog برای مودال
- react-multi-date-picker (انتخاب تاریخ شمسی در هدر و فرم‌ها)، `@aliasadollahi/jalali-datepicker` (گرید تقویم ماهانه در ویو تقویم)، chart.js + react-chartjs-2 (نمودارها)، lucide-react (آیکون‌ها)، Vazirmatn از `@fontsource`

## ساختار

```
src/
  domain/progress.ts      منطق خالص درصد پیشرفت، معوقه‌ها، پیشرفت هدف
  lib/                    jalali.ts (تبدیل شمسی)، dates.ts (روز منطقی)، mockData.ts، format.ts
  store/useAppStore.ts    state مرکزی + اکشن‌ها + persist
  components/ui/          Button, Card, Modal, Field, PillTabs, IconButton, EmptyState
  features/
    layout/               Sidebar, Header
    tasks/                MetricCards, OverdueBanner, TaskList, TaskItem, TaskModal
    calendar/             CalendarView
    charts/               ChartsView, DonutCard
    goals/                GoalsView, GoalCard, GoalModal
    settings/             SettingsView
prototype/index.html      پروتوتایپ اولیه (مرجع طراحی)
```

## داده‌ها

همه‌چیز در مرورگر (`localStorage`) ذخیره می‌شود و در اولین اجرا داده‌های نمونه ساخته می‌شود. از صفحه «تنظیمات سیستم» می‌توان داده‌ها را بازنشانی یا پاک کرد.
