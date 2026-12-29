import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type {
  ChartPeriod,
  Goal,
  GoalInput,
  Settings,
  Task,
  TaskFilter,
  TaskInput,
  UiState,
  ViewName,
} from '@/types';
import { generateMockData } from '@/lib/mockData';
import { getLogicalToday } from '@/lib/dates';
import { toJalali } from '@/lib/jalali';
import { newId } from '@/lib/id';
import { getOverdueTasks } from '@/domain/progress';

const DEFAULT_BOUNDARY_HOUR = 4;
export const STORAGE_KEY = 'taskflow_react_v1';

interface AppStore {
  tasks: Task[];
  goals: Goal[];
  settings: Settings;
  ui: UiState;

  // UI actions
  setView: (view: ViewName) => void;
  setSelectedDate: (isoDate: string) => void;
  setTaskFilter: (filter: TaskFilter) => void;
  setSearchQuery: (query: string) => void;
  setChartPeriod: (period: ChartPeriod) => void;
  prevCalendarMonth: () => void;
  nextCalendarMonth: () => void;
  goCalendarToday: () => void;
  openNewTaskModal: () => void;
  openEditTaskModal: (taskId: string) => void;
  closeTaskModal: () => void;
  openGoalModal: () => void;
  closeGoalModal: () => void;

  // Task actions
  toggleTaskStatus: (taskId: string) => void;
  moveTaskToDate: (taskId: string, isoDate: string) => void;
  moveAllOverdueToToday: () => void;
  ignoreTask: (taskId: string) => void;
  ignoreAllOverdue: () => void;
  deleteTask: (taskId: string) => void;
  addTask: (input: TaskInput) => void;
  updateTask: (taskId: string, input: TaskInput) => void;

  // Goal actions
  addGoal: (input: GoalInput) => void;
  archiveGoal: (goalId: string) => void;

  // Settings actions
  setBoundaryHour: (hour: number) => void;
  resetToSampleData: () => void;
  clearAllData: () => void;
}

const initialMock = generateMockData(DEFAULT_BOUNDARY_HOUR);
const initialToday = getLogicalToday(DEFAULT_BOUNDARY_HOUR);
const initialJalali = toJalali(initialToday);

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      tasks: initialMock.tasks,
      goals: initialMock.goals,
      settings: { boundaryHour: DEFAULT_BOUNDARY_HOUR },
      ui: {
        currentView: 'tasks',
        selectedDate: initialToday,
        taskFilter: 'all',
        searchQuery: '',
        chartPeriod: 'weekly',
        calYear: initialJalali.jy,
        calMonth: initialJalali.jm,
        taskModal: { open: false, editingId: null },
        goalModalOpen: false,
      },

      // ---------- UI ----------
      setView: (currentView) => set((s) => ({ ui: { ...s.ui, currentView } })),
      setSelectedDate: (selectedDate) => set((s) => ({ ui: { ...s.ui, selectedDate } })),
      setTaskFilter: (taskFilter) => set((s) => ({ ui: { ...s.ui, taskFilter } })),
      setSearchQuery: (searchQuery) => set((s) => ({ ui: { ...s.ui, searchQuery } })),
      setChartPeriod: (chartPeriod) => set((s) => ({ ui: { ...s.ui, chartPeriod } })),

      prevCalendarMonth: () =>
        set((s) => {
          const { calMonth, calYear } = s.ui;
          return calMonth === 1
            ? { ui: { ...s.ui, calMonth: 12, calYear: calYear - 1 } }
            : { ui: { ...s.ui, calMonth: calMonth - 1 } };
        }),

      nextCalendarMonth: () =>
        set((s) => {
          const { calMonth, calYear } = s.ui;
          return calMonth === 12
            ? { ui: { ...s.ui, calMonth: 1, calYear: calYear + 1 } }
            : { ui: { ...s.ui, calMonth: calMonth + 1 } };
        }),

      goCalendarToday: () =>
        set((s) => {
          const today = getLogicalToday(s.settings.boundaryHour);
          const j = toJalali(today);
          return { ui: { ...s.ui, calYear: j.jy, calMonth: j.jm, selectedDate: today } };
        }),

      openNewTaskModal: () =>
        set((s) => ({ ui: { ...s.ui, taskModal: { open: true, editingId: null } } })),

      openEditTaskModal: (taskId) =>
        set((s) => ({ ui: { ...s.ui, taskModal: { open: true, editingId: taskId } } })),

      closeTaskModal: () =>
        set((s) => ({ ui: { ...s.ui, taskModal: { open: false, editingId: null } } })),

      openGoalModal: () => set((s) => ({ ui: { ...s.ui, goalModalOpen: true } })),

      closeGoalModal: () => set((s) => ({ ui: { ...s.ui, goalModalOpen: false } })),

      // ---------- Tasks ----------
      toggleTaskStatus: (taskId) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === taskId ? { ...t, status: t.status === 'done' ? 'pending' : 'done' } : t,
          ),
        })),

      moveTaskToDate: (taskId, isoDate) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === taskId
              ? { ...t, logical_date: isoDate, move_count: (t.move_count || 0) + 1 }
              : t,
          ),
        })),

      moveAllOverdueToToday: () =>
        set((s) => {
          const today = getLogicalToday(s.settings.boundaryHour);
          const overdueIds = new Set(getOverdueTasks(s.tasks, today).map((t) => t.id));
          return {
            tasks: s.tasks.map((t) =>
              overdueIds.has(t.id)
                ? { ...t, logical_date: today, move_count: (t.move_count || 0) + 1 }
                : t,
            ),
          };
        }),

      ignoreTask: (taskId) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === taskId ? { ...t, ignored: true } : t)),
        })),

      ignoreAllOverdue: () =>
        set((s) => {
          const today = getLogicalToday(s.settings.boundaryHour);
          const overdueIds = new Set(getOverdueTasks(s.tasks, today).map((t) => t.id));
          return {
            tasks: s.tasks.map((t) => (overdueIds.has(t.id) ? { ...t, ignored: true } : t)),
          };
        }),

      deleteTask: (taskId) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== taskId) })),

      addTask: (input) =>
        set((s) => {
          const task: Task = {
            id: newId('t'),
            status: 'pending',
            ignored: false,
            created_at: Date.now(),
            move_count: 0,
            ...input,
          };
          return { tasks: [...s.tasks, task] };
        }),

      updateTask: (taskId, input) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === taskId ? { ...t, ...input } : t)),
        })),

      // ---------- Goals ----------
      addGoal: (input) =>
        set((s) => {
          const goal: Goal = {
            id: newId('g'),
            status: 'active',
            created_at: Date.now(),
            ...input,
          };
          return { goals: [...s.goals, goal] };
        }),

      archiveGoal: (goalId) =>
        set((s) => ({
          goals: s.goals.map((g) => (g.id === goalId ? { ...g, status: 'archived' } : g)),
        })),

      // ---------- Settings ----------
      setBoundaryHour: (hour) =>
        set((s) => {
          const today = getLogicalToday(hour);
          return {
            settings: { ...s.settings, boundaryHour: hour },
            ui: { ...s.ui, selectedDate: today },
          };
        }),

      resetToSampleData: () =>
        set((s) => {
          const mock = generateMockData(s.settings.boundaryHour);
          return { tasks: mock.tasks, goals: mock.goals };
        }),

      clearAllData: () => set({ tasks: [], goals: [] }),
    }),
    {
      name: STORAGE_KEY,
      version: 1,
      partialize: (s) => ({ tasks: s.tasks, goals: s.goals, settings: s.settings }),
    },
  ),
);
