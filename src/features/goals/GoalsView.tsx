import { Plus } from 'lucide-react';

import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { GoalCard } from './GoalCard';
import { GoalModal } from './GoalModal';

export function GoalsView() {
  const goals = useAppStore((s) => s.goals);
  const openGoalModal = useAppStore((s) => s.openGoalModal);

  const activeGoals = goals.filter((g) => g.status === 'active');

  return (
    <div className="space-y-6">
      <Card className="space-y-6 p-6">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-line pb-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-bodytext">اهداف کلیدی (بلندمدت و کوتاه‌مدت)</h3>
            <p className="text-xs text-subtext">
              تسک‌های خود را به این اهداف متصل کنید. آرشیو هدف تسک‌های متصل را حذف نمی‌کند.
            </p>
          </div>
          <Button onClick={openGoalModal}>
            <Plus className="h-4 w-4" />
            <span>هدف جدید</span>
          </Button>
        </div>

        {activeGoals.length === 0 ? (
          <EmptyState>هیچ هدف فعالی ثبت نشده است.</EmptyState>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {activeGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        )}
      </Card>

      <GoalModal />
    </div>
  );
}
