import type { Category, Task } from '@/types';

/** Completion percentage for one logical day and category (null when no task exists). */
export function progressOf(tasks: Task[], isoDate: string, category: Category): number | null {
  const match = tasks.filter((t) => t.logical_date === isoDate && t.category === category);
  if (match.length === 0) return null;
  const done = match.filter((t) => t.status === 'done').length;
  return Math.round((done / match.length) * 100);
}

/** Aggregate completion over a list of logical days for one category. */
export function overallOf(
  tasks: Task[],
  isoDates: string[],
  category: Category,
): { pct: number | null; done: number; total: number } {
  const match = tasks.filter(
    (t) => isoDates.includes(t.logical_date) && t.category === category,
  );
  if (match.length === 0) return { pct: null, done: 0, total: 0 };
  const done = match.filter((t) => t.status === 'done').length;
  return { pct: Math.round((done / match.length) * 100), done, total: match.length };
}

/** Pending, not-ignored tasks whose logical day is before today. */
export function getOverdueTasks(tasks: Task[], todayIso: string): Task[] {
  return tasks.filter(
    (t) => t.status === 'pending' && !t.ignored && t.logical_date < todayIso,
  );
}

/** Progress of all tasks linked to a goal (archived or not). */
export function goalProgress(
  tasks: Task[],
  goalId: string,
): { pct: number; done: number; total: number } {
  const linked = tasks.filter((t) => t.goal_id === goalId);
  const done = linked.filter((t) => t.status === 'done').length;
  return {
    pct: linked.length > 0 ? Math.round((done / linked.length) * 100) : 0,
    done,
    total: linked.length,
  };
}
