import { AlarmClock, CircleCheck, FileText, TrendingUp } from 'lucide-react';

import { useAppStore } from '@/store/useAppStore';
import { getLogicalToday } from '@/lib/dates';
import { fa } from '@/lib/format';
import { getOverdueTasks, progressOf } from '@/domain/progress';

/** Four overview cards at the top of the tasks dashboard. */
export function MetricCards() {
  const tasks = useAppStore((s) => s.tasks);
  const selectedDate = useAppStore((s) => s.ui.selectedDate);
  const boundaryHour = useAppStore((s) => s.settings.boundaryHour);

  const today = getLogicalToday(boundaryHour);
  const dayTasks = tasks.filter((t) => t.logical_date === selectedDate);
  const growthTotal = dayTasks.filter((t) => t.category === 'growth').length;
  const growthDone = dayTasks.filter((t) => t.category === 'growth' && t.status === 'done').length;
  const dailyTotal = dayTasks.filter((t) => t.category === 'daily').length;
  const dailyDone = dayTasks.filter((t) => t.category === 'daily' && t.status === 'done').length;

  const growthPct = progressOf(tasks, selectedDate, 'growth');
  const dailyPct = progressOf(tasks, selectedDate, 'daily');
  const overdueCount = getOverdueTasks(tasks, today).length;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Total tasks of the day */}
      <div className="flex items-center justify-between rounded-2xl border border-line bg-surface p-4 shadow-sm">
        <div>
          <p className="text-xs font-medium text-subtext">کل کارهای این روز</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-bodytext">{fa(dayTasks.length)}</span>
            <span className="text-xs text-subtext">فعالیت ثبت‌شده</span>
          </div>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-softblue text-brand-800">
          <FileText className="h-6 w-6" />
        </div>
      </div>

      {/* Growth progress (navy accent) */}
      <div className="flex items-center justify-between rounded-2xl bg-gradient-to-br from-brand-800 to-brand-700 p-4 text-white shadow-md">
        <div>
          <p className="text-xs font-medium text-blue-200">پیشرفت کاری و رشد</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">
              {growthPct !== null ? `${fa(growthPct)}٪` : '—'}
            </span>
            <span className="text-xs text-blue-200">
              {fa(growthDone)} از {fa(growthTotal)} کار
            </span>
          </div>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
          <TrendingUp className="h-6 w-6 text-blue-200" />
        </div>
      </div>

      {/* Daily habits progress */}
      <div className="flex items-center justify-between rounded-2xl border border-line bg-surface p-4 shadow-sm">
        <div>
          <p className="text-xs font-medium text-subtext">پیشرفت کارهای روزمره</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-daily">
              {dailyPct !== null ? `${fa(dailyPct)}٪` : '—'}
            </span>
            <span className="text-xs text-subtext">
              {fa(dailyDone)} از {fa(dailyTotal)} کار
            </span>
          </div>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 text-daily">
          <CircleCheck className="h-6 w-6" />
        </div>
      </div>

      {/* Overdue tasks */}
      <div className="flex items-center justify-between rounded-2xl border border-line bg-surface p-4 shadow-sm">
        <div>
          <p className="text-xs font-medium text-subtext">عقب‌افتاده از روزهای قبل</p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-alert">{fa(overdueCount)}</span>
            <span className="text-xs text-subtext">نیازمند تعیین‌تکلیف</span>
          </div>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-100 bg-rose-50 text-alert">
          <AlarmClock className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
