import { CirclePlus } from 'lucide-react';

import { useAppStore } from '@/store/useAppStore';
import { getLogicalToday } from '@/lib/dates';
import { fa } from '@/lib/format';
import { formatFullJalaliWithWeekday } from '@/lib/jalali';
import { Card } from '@/components/ui/Card';
import { PillTabs } from '@/components/ui/PillTabs';
import { EmptyState } from '@/components/ui/EmptyState';
import { TaskItem } from './TaskItem';
import type { TaskFilter } from '@/types';

const FILTER_OPTIONS: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'همه' },
  { value: 'growth', label: 'کاری و رشد' },
  { value: 'daily', label: 'کارهای روزانه' },
];

export function TaskList() {
  const tasks = useAppStore((s) => s.tasks);
  const selectedDate = useAppStore((s) => s.ui.selectedDate);
  const taskFilter = useAppStore((s) => s.ui.taskFilter);
  const searchQuery = useAppStore((s) => s.ui.searchQuery);
  const setTaskFilter = useAppStore((s) => s.setTaskFilter);
  const openNewTaskModal = useAppStore((s) => s.openNewTaskModal);
  const boundaryHour = useAppStore((s) => s.settings.boundaryHour);

  const today = getLogicalToday(boundaryHour);
  const query = searchQuery.trim().toLowerCase();

  const filtered = tasks
    .filter((t) => t.logical_date === selectedDate)
    .filter((t) => taskFilter === 'all' || t.category === taskFilter)
    .filter(
      (t) =>
        query === '' ||
        t.title.toLowerCase().includes(query) ||
        (t.note && t.note.toLowerCase().includes(query)),
    );

  const title =
    selectedDate === today ? 'کارهای امروز من' : `کارهای ${formatFullJalaliWithWeekday(selectedDate)}`;

  return (
    <Card className="space-y-4">
      <div className="flex flex-col items-start justify-between gap-3 border-b border-line pb-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-brand-800" />
          <h3 className="text-base font-bold text-bodytext">{title}</h3>
          <span className="rounded-full border border-line bg-softblue px-2.5 py-0.5 text-xs font-semibold text-brand-800">
            {fa(filtered.length)} کار
          </span>
        </div>

        <PillTabs
          ariaLabel="فیلتر دسته‌بندی فعالیت‌ها"
          options={FILTER_OPTIONS}
          value={taskFilter}
          onChange={setTaskFilter}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState>
          <CirclePlus className="mx-auto mb-2 h-10 w-10 text-subtext/50" />
          <p className="text-xs font-medium">هیچ فعالیتی برای این تاریخ یافت نشد.</p>
          <button
            type="button"
            onClick={openNewTaskModal}
            className="mt-3 cursor-pointer text-xs font-bold text-brand-800 hover:underline"
          >
            ثبت اولین کار برای این روز
          </button>
        </EmptyState>
      ) : (
        <ul className="min-h-[160px] space-y-2.5">
          {filtered.map((task) => (
            <li key={task.id}>
              <TaskItem task={task} today={today} />
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
