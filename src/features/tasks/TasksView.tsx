import { MetricCards } from './MetricCards';
import { OverdueBanner } from './OverdueBanner';
import { TaskList } from './TaskList';
import { TaskModal } from './TaskModal';

export function TasksView() {
  return (
    <div className="space-y-6">
      <MetricCards />
      <OverdueBanner />
      <TaskList />
      <TaskModal />
    </div>
  );
}
