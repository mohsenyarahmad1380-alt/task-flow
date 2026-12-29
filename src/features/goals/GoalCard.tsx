import { Archive, Target } from 'lucide-react';

import { useAppStore } from '@/store/useAppStore';
import { fa } from '@/lib/format';
import { goalProgress } from '@/domain/progress';
import type { Goal } from '@/types';

export function GoalCard({ goal }: { goal: Goal }) {
  const tasks = useAppStore((s) => s.tasks);
  const archiveGoal = useAppStore((s) => s.archiveGoal);

  const { pct, done, total } = goalProgress(tasks, goal.id);

  const handleArchive = () => {
    if (
      confirm(
        'با آرشیو این هدف، کارهای متصل به آن باقی می‌مانند اما هدف دیگر در لیست فعال نمایش داده نمی‌شود. ادامه می‌دهید؟',
      )
    ) {
      archiveGoal(goal.id);
    }
  };

  return (
    <div className="space-y-3 rounded-2xl border border-line bg-surface p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-100 font-bold text-brand-800">
            <Target className="h-4 w-4" />
          </span>
          <div>
            <h4 className="text-xs font-bold text-bodytext">{goal.title}</h4>
            <span className="text-[10px] text-subtext">
              {goal.type === 'long_term' ? 'هدف بلندمدت' : 'هدف کوتاه‌مدت'}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleArchive}
          title="آرشیو هدف"
          aria-label={`آرشیو هدف ${goal.title}`}
          className="cursor-pointer rounded-lg p-1.5 text-subtext transition hover:bg-softblue hover:text-alert"
        >
          <Archive className="h-4 w-4" />
        </button>
      </div>

      <div>
        <div className="mb-1 flex items-center justify-between text-xs text-subtext">
          <span>پیشرفت کارهای متصل</span>
          <span className="font-bold text-brand-800">
            {fa(pct)}٪ ({fa(done)}/{fa(total)})
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full border border-line bg-softblue">
          <div
            className="h-full rounded-full bg-brand-800 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
