import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';

import { useAppStore } from '@/store/useAppStore';
import { getLogicalToday } from '@/lib/dates';
import { cn, fa } from '@/lib/format';
import { JALALI_MONTH_NAMES, jToDate, jalaliMonthLength } from '@/lib/jalali';
import { Card } from '@/components/ui/Card';

const WEEKDAYS = ['شنبه', '۱شنبه', '۲شنبه', '۳شنبه', '۴شنبه', '۵شنبه', 'جمعه'];

export function CalendarView() {
  const tasks = useAppStore((s) => s.tasks);
  const calYear = useAppStore((s) => s.ui.calYear);
  const calMonth = useAppStore((s) => s.ui.calMonth);
  const selectedDate = useAppStore((s) => s.ui.selectedDate);
  const boundaryHour = useAppStore((s) => s.settings.boundaryHour);
  const prevCalendarMonth = useAppStore((s) => s.prevCalendarMonth);
  const nextCalendarMonth = useAppStore((s) => s.nextCalendarMonth);
  const goCalendarToday = useAppStore((s) => s.goCalendarToday);
  const setSelectedDate = useAppStore((s) => s.setSelectedDate);
  const setView = useAppStore((s) => s.setView);

  const today = getLogicalToday(boundaryHour);

  // Saturday = 0 offset of the first day of the Jalali month
  const firstDayIso = jToDate(calYear, calMonth, 1);
  const [fy, fm, fd] = firstDayIso.split('-').map(Number);
  const startOffset = (new Date(fy, fm - 1, fd).getDay() + 1) % 7;
  const daysCount = jalaliMonthLength(calYear, calMonth);

  const cells: (number | null)[] = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysCount }, (_, i) => i + 1),
  ];
  // Trailing empty cells so the last week is complete
  const trailing = (7 - (cells.length % 7)) % 7;
  cells.push(...Array.from({ length: trailing }, () => null));

  const openDay = (dayIso: string) => {
    setSelectedDate(dayIso);
    setView('tasks');
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between border-b border-line pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-line bg-softblue text-brand-800">
              <CalendarDays className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-bodytext">
                {JALALI_MONTH_NAMES[calMonth]} {fa(calYear)}
              </h3>
              <p className="text-xs text-subtext">
                برای مشاهده و ثبت کارهای هر روز، روی خانه آن روز کلیک کنید.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="ماه قبل"
              onClick={prevCalendarMonth}
              className="cursor-pointer rounded-xl border border-line p-2.5 text-bodytext transition hover:bg-softblue"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goCalendarToday}
              className="cursor-pointer rounded-xl border border-line bg-softblue px-3.5 py-2 text-xs font-semibold text-brand-800 transition hover:bg-brand-50"
            >
              امروز
            </button>
            <button
              type="button"
              aria-label="ماه بعد"
              onClick={nextCalendarMonth}
              className="cursor-pointer rounded-xl border border-line p-2.5 text-bodytext transition hover:bg-softblue"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Weekday titles */}
        <div className="mb-2 grid grid-cols-7 gap-2 text-center text-xs font-semibold text-subtext">
          {WEEKDAYS.map((day, index) => (
            <div key={day} className={cn(index === 6 && 'text-rose-600')}>
              {day}
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7 gap-2">
          {cells.map((day, index) => {
            if (day === null) {
              return (
                <div
                  key={`empty-${index}`}
                  className="h-24 rounded-2xl border border-transparent bg-softblue/30"
                />
              );
            }

            const dayIso = jToDate(calYear, calMonth, day);
            const dayTasks = tasks.filter((t) => t.logical_date === dayIso);
            const growthTasks = dayTasks.filter((t) => t.category === 'growth');
            const dailyTasks = dayTasks.filter((t) => t.category === 'daily');
            const growthDone = growthTasks.filter((t) => t.status === 'done').length;
            const dailyDone = dailyTasks.filter((t) => t.status === 'done').length;
            const isToday = dayIso === today;
            const isSelected = dayIso === selectedDate;

            return (
              <button
                key={dayIso}
                type="button"
                onClick={() => openDay(dayIso)}
                aria-label={`${fa(day)} ${JALALI_MONTH_NAMES[calMonth]} — ${fa(dayTasks.length)} کار`}
                className={cn(
                  'flex h-24 cursor-pointer flex-col justify-between rounded-2xl border p-2.5 text-right transition',
                  isSelected
                    ? 'border-brand-500 bg-brand-50 shadow-sm ring-2 ring-brand-500/20'
                    : isToday
                      ? 'border-brand-800 bg-surface shadow-xs ring-1 ring-brand-800/40'
                      : 'border-line bg-surface hover:bg-softblue/50',
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      'text-xs font-bold',
                      isToday
                        ? 'flex h-6 w-6 items-center justify-center rounded-full bg-brand-800 text-white'
                        : 'text-bodytext',
                    )}
                  >
                    {fa(day)}
                  </span>
                  {dayTasks.length > 0 && (
                    <span className="text-[10px] font-medium text-subtext">
                      {fa(dayTasks.length)} کار
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  {growthTasks.length > 0 && (
                    <div className="flex items-center justify-between rounded-md bg-brand-100 px-1.5 py-0.5 text-[10px] font-semibold text-brand-800">
                      <span>کاری</span>
                      <span>
                        {fa(growthDone)}/{fa(growthTasks.length)}
                      </span>
                    </div>
                  )}
                  {dailyTasks.length > 0 && (
                    <div className="flex items-center justify-between rounded-md bg-sky-100 px-1.5 py-0.5 text-[10px] font-semibold text-daily">
                      <span>روزانه</span>
                      <span>
                        {fa(dailyDone)}/{fa(dailyTasks.length)}
                      </span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
