import { CircleAlert, Trash2 } from 'lucide-react';

import { useAppStore } from '@/store/useAppStore';
import { getLogicalToday } from '@/lib/dates';
import { fa } from '@/lib/format';
import { formatJalaliReadable } from '@/lib/jalali';
import { getOverdueTasks } from '@/domain/progress';
import { Button } from '@/components/ui/Button';
import type { Task } from '@/types';

/** Banner shown on today's dashboard when pending tasks from previous days remain. */
export function OverdueBanner() {
  const tasks = useAppStore((s) => s.tasks);
  const selectedDate = useAppStore((s) => s.ui.selectedDate);
  const boundaryHour = useAppStore((s) => s.settings.boundaryHour);
  const moveAllOverdueToToday = useAppStore((s) => s.moveAllOverdueToToday);
  const ignoreAllOverdue = useAppStore((s) => s.ignoreAllOverdue);

  const today = getLogicalToday(boundaryHour);
  const overdue = getOverdueTasks(tasks, today);

  if (selectedDate !== today || overdue.length === 0) return null;

  return (
    <section className="rounded-2xl border border-rose-200 bg-rose-50 p-4 shadow-sm" aria-label="کارهای عقب‌افتاده">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-alert text-white">
            <CircleAlert className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-rose-950">
              {fa(overdue.length)} کار عقب‌افتاده از روزهای گذشته باقی مانده است
            </h4>
            <p className="mt-0.5 text-xs text-rose-800/80">
              هیچ کاری خودبه‌خود منتقل نمی‌شود. مایلید کارهای معوقه را به امروز انتقال دهید یا
              نادیده بگیرید؟
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
          <Button variant="danger" size="sm" onClick={moveAllOverdueToToday}>
            انتقال همه به امروز
          </Button>
          <Button variant="secondary" size="sm" onClick={ignoreAllOverdue} className="bg-white hover:bg-rose-100">
            نادیده‌گرفتن
          </Button>
        </div>
      </div>

      <ul className="mt-3 space-y-2 border-t border-rose-200/70 pt-3">
        {overdue.map((task) => (
          <OverdueItem key={task.id} task={task} today={today} />
        ))}
      </ul>
    </section>
  );
}

function OverdueItem({ task, today }: { task: Task; today: string }) {
  const moveTaskToDate = useAppStore((s) => s.moveTaskToDate);
  const ignoreTask = useAppStore((s) => s.ignoreTask);
  const deleteTask = useAppStore((s) => s.deleteTask);

  return (
    <li className="flex items-center justify-between gap-2 rounded-xl border border-rose-200/80 bg-white/80 p-2.5 text-xs">
      <div className="flex min-w-0 items-center gap-2">
        <span className="truncate font-semibold text-rose-950">{task.title}</span>
        <span className="shrink-0 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] text-rose-700">
          تاریخ ثبت: {formatJalaliReadable(task.logical_date)}
        </span>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => moveTaskToDate(task.id, today)}
          className="cursor-pointer rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-rose-700"
        >
          انتقال به امروز
        </button>
        <button
          type="button"
          onClick={() => ignoreTask(task.id)}
          className="cursor-pointer text-[11px] text-rose-800 hover:underline"
        >
          نادیده‌گرفتن
        </button>
        <button
          type="button"
          aria-label={`حذف ${task.title}`}
          title="حذف"
          onClick={() => {
            if (confirm('آیا از حذف این فعالیت اطمینان دارید؟')) deleteTask(task.id);
          }}
          className="cursor-pointer p-1 text-rose-400 transition hover:text-rose-700"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </li>
  );
}
