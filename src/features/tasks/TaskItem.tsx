import { ArrowLeft, Calendar, Check, CircleCheck, Pencil, Target, Trash2, TrendingUp } from 'lucide-react';

import { useAppStore } from '@/store/useAppStore';
import { cn, fa } from '@/lib/format';
import { formatJalaliReadable } from '@/lib/jalali';
import { getTomorrowIso } from '@/lib/dates';
import { IconButton } from '@/components/ui/IconButton';
import type { Task } from '@/types';

interface TaskItemProps {
  task: Task;
  /** Logical today (yyyy-mm-dd) used to detect late due dates */
  today: string;
}

export function TaskItem({ task, today }: TaskItemProps) {
  const toggleTaskStatus = useAppStore((s) => s.toggleTaskStatus);
  const moveTaskToDate = useAppStore((s) => s.moveTaskToDate);
  const openEditTaskModal = useAppStore((s) => s.openEditTaskModal);
  const deleteTask = useAppStore((s) => s.deleteTask);
  const goals = useAppStore((s) => s.goals);

  const isDone = task.status === 'done';
  const isGrowth = task.category === 'growth';
  const goal = task.goal_id ? goals.find((g) => g.id === task.goal_id) : null;
  const isDueLate = !!task.due_date && task.due_date < today && !isDone;

  const removeTask = () => {
    if (confirm('آیا از حذف این فعالیت اطمینان دارید؟')) deleteTask(task.id);
  };

  return (
    <div
      className={cn(
        'group flex flex-col gap-2 rounded-2xl border border-line bg-surface p-3.5 transition duration-150 hover:bg-softblue/30',
        isDone && 'bg-softblue/20 opacity-70',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          {/* Checkbox */}
          <button
            type="button"
            role="checkbox"
            aria-checked={isDone}
            aria-label={isDone ? 'برگرداندن به حالت انجام‌نشده' : 'علامت‌گذاری به‌عنوان انجام‌شده'}
            onClick={() => toggleTaskStatus(task.id)}
            className={cn(
              'mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 transition',
              isDone
                ? 'border-brand-800 bg-brand-800 text-white shadow-xs'
                : 'border-subtext/40 bg-white hover:border-brand-800',
            )}
          >
            {isDone && <Check className="h-4 w-4" strokeWidth={2.5} />}
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'text-xs font-semibold',
                  isDone ? 'text-subtext line-through' : 'text-bodytext',
                )}
              >
                {task.title}
              </span>

              <span
                className={cn(
                  'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold',
                  isGrowth ? 'bg-brand-100 text-brand-800' : 'bg-sky-100 text-daily',
                )}
              >
                {isGrowth ? (
                  <TrendingUp className="h-3.5 w-3.5" />
                ) : (
                  <CircleCheck className="h-3.5 w-3.5" />
                )}
                <span>{isGrowth ? 'کاری و رشد' : 'روزانه'}</span>
              </span>

              {goal && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-brand-100 bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-800">
                  <Target className="h-3.5 w-3.5 text-brand-700" />
                  <span>{goal.title}</span>
                </span>
              )}

              {task.due_date && (
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-medium',
                    isDueLate ? 'bg-rose-100 text-alert' : 'bg-softblue text-subtext',
                  )}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>مهلت: {formatJalaliReadable(task.due_date)}</span>
                </span>
              )}

              {task.move_count > 0 && (
                <span
                  title="تعداد دفعات انتقال به روز بعد"
                  className="rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[11px] font-medium text-amber-700"
                >
                  انتقال: {fa(task.move_count)}×
                </span>
              )}
            </div>

            {task.note && (
              <p className="mt-1 text-[11px] leading-relaxed text-subtext">{task.note}</p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1 opacity-80 transition group-hover:opacity-100">
          <IconButton
            label="انتقال به فردا"
            onClick={() => moveTaskToDate(task.id, getTomorrowIso(task.logical_date))}
          >
            <ArrowLeft className="h-4 w-4" />
          </IconButton>
          <IconButton label="ویرایش" onClick={() => openEditTaskModal(task.id)}>
            <Pencil className="h-4 w-4" />
          </IconButton>
          <IconButton label="حذف" tone="danger" onClick={removeTask}>
            <Trash2 className="h-4 w-4" />
          </IconButton>
        </div>
      </div>
    </div>
  );
}
