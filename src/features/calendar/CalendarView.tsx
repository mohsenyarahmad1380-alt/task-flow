import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  JalaliMonthGrid,
  type BaseDayCell,
  type DayClickInfo,
} from '@aliasadollahi/jalali-datepicker';
import '@aliasadollahi/jalali-datepicker/styles.css';

import { useAppStore } from '@/store/useAppStore';
import { getLogicalToday } from '@/lib/dates';
import { cn, fa } from '@/lib/format';
import { JALALI_MONTH_NAMES, jToDate, toJalali } from '@/lib/jalali';
import { Card } from '@/components/ui/Card';
import type { Task } from '@/types';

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

  // Logical today (respects the boundary hour) drives the "today" marker
  const today = getLogicalToday(boundaryHour);
  const todayJalali = toJalali(today);
  const gridToday = { year: todayJalali.jy, month: todayJalali.jm, day: todayJalali.jd };

  const openDay = (info: DayClickInfo) => {
    if (info.isOutside) return;
    setSelectedDate(jToDate(info.date.year, info.date.month, info.date.day));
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

        {/* Weekday titles (the library header is hidden so labels match the design) */}
        <div className="mx-auto mb-2 grid max-w-3xl grid-cols-7 gap-2 text-center text-xs font-semibold text-subtext">
          {WEEKDAYS.map((day, index) => (
            <div key={day} className={cn(index === 6 && 'text-rose-600')}>
              {day}
            </div>
          ))}
        </div>

        {/* Month grid from jalali-datepicker, themed through --jdp-* CSS variables */}
        <div className="taskflow-calendar mx-auto max-w-3xl">
          <JalaliMonthGrid
            year={calYear}
            month={calMonth}
            weeks="auto"
            showWeekdayHeader={false}
            today={gridToday}
            onDayClick={openDay}
            renderDay={(cell) => (
              <DayCell cell={cell} tasks={tasks} today={today} selectedDate={selectedDate} />
            )}
          />
        </div>
      </Card>
    </div>
  );
}

interface DayCellProps {
  cell: BaseDayCell;
  tasks: Task[];
  today: string;
  selectedDate: string;
}

/** Custom content rendered inside each day cell of the library grid */
function DayCell({ cell, tasks, today, selectedDate }: DayCellProps) {
  if (cell.isOutside) return null;

  const iso = jToDate(cell.date.year, cell.date.month, cell.date.day);
  const dayTasks = tasks.filter((t) => t.logical_date === iso);
  const growthTasks = dayTasks.filter((t) => t.category === 'growth');
  const dailyTasks = dayTasks.filter((t) => t.category === 'daily');
  const growthDone = growthTasks.filter((t) => t.status === 'done').length;
  const dailyDone = dailyTasks.filter((t) => t.status === 'done').length;
  const isToday = iso === today;
  const isSelected = iso === selectedDate;

  return (
    <span
      className={cn(
        'flex h-full w-full flex-col justify-between rounded-2xl border p-2 text-right transition',
        isSelected
          ? 'border-brand-500 bg-brand-50 shadow-sm ring-2 ring-brand-500/20'
          : isToday
            ? 'border-brand-800 bg-surface shadow-xs ring-1 ring-brand-800/40'
            : 'border-line bg-surface',
      )}
    >
      <span className="flex items-center justify-between">
        <span
          className={cn(
            'text-xs font-bold',
            isToday
              ? 'flex h-6 w-6 items-center justify-center rounded-full bg-brand-800 text-white'
              : 'text-bodytext',
          )}
        >
          {fa(cell.date.day)}
        </span>
        {dayTasks.length > 0 && (
          <span className="text-[10px] font-medium text-subtext">
            {fa(dayTasks.length)} کار
          </span>
        )}
      </span>

      <span className="space-y-1">
        {growthTasks.length > 0 && (
          <span className="flex items-center justify-between rounded-md bg-brand-100 px-1.5 py-0.5 text-[10px] font-semibold text-brand-800">
            <span>کاری</span>
            <span>
              {fa(growthDone)}/{fa(growthTasks.length)}
            </span>
          </span>
        )}
        {dailyTasks.length > 0 && (
          <span className="flex items-center justify-between rounded-md bg-sky-100 px-1.5 py-0.5 text-[10px] font-semibold text-daily">
            <span>روزانه</span>
            <span>
              {fa(dailyDone)}/{fa(dailyTasks.length)}
            </span>
          </span>
        )}
      </span>
    </span>
  );
}
