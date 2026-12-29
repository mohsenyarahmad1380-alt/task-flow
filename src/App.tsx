import { Sidebar } from '@/features/layout/Sidebar';
import { Header } from '@/features/layout/Header';
import { TasksView } from '@/features/tasks/TasksView';
import { CalendarView } from '@/features/calendar/CalendarView';
import { ChartsView } from '@/features/charts/ChartsView';
import { GoalsView } from '@/features/goals/GoalsView';
import { SettingsView } from '@/features/settings/SettingsView';
import { useAppStore } from '@/store/useAppStore';

export default function App() {
  const currentView = useAppStore((s) => s.ui.currentView);

  return (
    <div className="flex min-h-screen items-center justify-center p-2 md:p-6">
      <div className="flex min-h-[92vh] w-full max-w-[1540px] flex-col overflow-hidden rounded-3xl border border-line bg-canvas shadow-2xl md:flex-row">
        <Sidebar />
        <main className="flex flex-1 flex-col overflow-hidden bg-canvas">
          <Header />
          <div className="custom-scrollbar flex-1 space-y-6 overflow-y-auto p-6">
            {currentView === 'tasks' && <TasksView />}
            {currentView === 'calendar' && <CalendarView />}
            {currentView === 'charts' && <ChartsView />}
            {currentView === 'goals' && <GoalsView />}
            {currentView === 'settings' && <SettingsView />}
          </div>
        </main>
      </div>
    </div>
  );
}
