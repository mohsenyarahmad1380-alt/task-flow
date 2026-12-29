import { BarChart3, CalendarDays, CircleCheck, LayoutGrid, Settings, Sparkles, Target, type LucideIcon } from 'lucide-react';

import { useAppStore } from '@/store/useAppStore';
import { cn, fa } from '@/lib/format';
import { formatJalaliReadable } from '@/lib/jalali';
import { getLogicalToday } from '@/lib/dates';
import type { ViewName } from '@/types';

interface NavItem {
  view: ViewName;
  label: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { view: 'tasks', label: 'داشبورد فعالیت‌ها', icon: LayoutGrid },
  { view: 'calendar', label: 'تقویم شمسی', icon: CalendarDays },
  { view: 'charts', label: 'گزارش و نمودارها', icon: BarChart3 },
  { view: 'goals', label: 'اهداف کلیدی', icon: Target },
  { view: 'settings', label: 'تنظیمات سیستم', icon: Settings },
];

export function Sidebar() {
  const currentView = useAppStore((s) => s.ui.currentView);
  const setView = useAppStore((s) => s.setView);
  const tasks = useAppStore((s) => s.tasks);
  const selectedDate = useAppStore((s) => s.ui.selectedDate);
  const boundaryHour = useAppStore((s) => s.settings.boundaryHour);

  const today = getLogicalToday(boundaryHour);
  const dayTasks = tasks.filter((t) => t.logical_date === selectedDate);
  const doneCount = dayTasks.filter((t) => t.status === 'done').length;
  const summaryText =
    dayTasks.length === 0
      ? 'کاری برای این تاریخ ثبت نشده است.'
      : `تاکنون ${fa(doneCount)} کار از ${fa(dayTasks.length)} کار تکمیل شده است.`;

  return (
    <aside className="relative flex w-full shrink-0 select-none flex-col justify-between bg-brand-800 p-6 text-white md:w-64">
      <div>
        {/* Brand */}
        <div className="mb-9 flex items-center gap-3.5 border-b border-white/10 pb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-inner">
            <Sparkles className="h-6 w-6 text-blue-200" />
          </div>
          <div>
            <h1 className="flex items-center gap-1.5 text-base font-bold tracking-tight text-white">
              مسیر من
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-normal text-blue-200">
                نسخه جدید
              </span>
            </h1>
            <p className="mt-0.5 text-xs text-blue-200/70">مدیریت رشد و فعالیت‌ها</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1.5 text-sm font-medium" aria-label="ناوبری اصلی">
          {NAV_ITEMS.map(({ view, label, icon: Icon }) => {
            const active = view === currentView;
            return (
              <button
                key={view}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => setView(view)}
                className={cn(
                  'flex w-full cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 transition duration-200',
                  active
                    ? 'bg-white/15 font-semibold text-white shadow-sm'
                    : 'text-blue-200/80 hover:bg-white/10 hover:text-white',
                )}
              >
                <Icon className="h-5 w-5 text-blue-200" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Today summary */}
      <div className="mt-6 space-y-2 rounded-2xl border border-white/10 bg-white/10 p-4 text-xs text-blue-100">
        <div className="flex items-center justify-between text-blue-200">
          <span className="flex items-center gap-1.5 font-medium">
            <CircleCheck className="h-4 w-4 text-emerald-300" />
            وضعیت امروز
          </span>
          <span className="text-[11px] font-semibold text-white">{formatJalaliReadable(today)}</span>
        </div>
        <p className="text-[11px] leading-relaxed text-blue-200/80">{summaryText}</p>
      </div>
    </aside>
  );
}
