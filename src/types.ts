export type Category = 'growth' | 'daily';

export type TaskStatus = 'pending' | 'done';

export type GoalType = 'long_term' | 'short_term';

export type GoalStatus = 'active' | 'archived';

export type ViewName = 'tasks' | 'calendar' | 'charts' | 'goals' | 'settings';

export type TaskFilter = 'all' | Category;

export type ChartPeriod = 'weekly' | 'monthly';

export interface Task {
  id: string;
  title: string;
  category: Category;
  goal_id: string | null;
  status: TaskStatus;
  note: string;
  /** ISO date (yyyy-mm-dd) of the logical day the task belongs to */
  logical_date: string;
  /** ISO date (yyyy-mm-dd) deadline, optional */
  due_date: string | null;
  ignored: boolean;
  created_at: number;
  move_count: number;
}

export interface Goal {
  id: string;
  title: string;
  type: GoalType;
  status: GoalStatus;
  created_at: number;
}

export interface Settings {
  boundaryHour: number;
}

export interface UiState {
  currentView: ViewName;
  selectedDate: string;
  taskFilter: TaskFilter;
  searchQuery: string;
  chartPeriod: ChartPeriod;
  calYear: number;
  calMonth: number;
  taskModal: { open: boolean; editingId: string | null };
  goalModalOpen: boolean;
}

/** Payload for creating or editing a task from the task modal */
export interface TaskInput {
  title: string;
  category: Category;
  goal_id: string | null;
  logical_date: string;
  due_date: string | null;
  note: string;
}

export interface GoalInput {
  title: string;
  type: GoalType;
}
