import type { Goal, Task } from '@/types';
import { getRelativeIso } from './dates';

/** Rich sample data ported from the prototype so every view has content on first run. */
export function generateMockData(boundaryHour: number): { goals: Goal[]; tasks: Task[] } {
  const goals: Goal[] = [
    {
      id: 'g1',
      title: 'تسلط عمیق بر معماری React و TypeScript',
      type: 'long_term',
      status: 'active',
      created_at: Date.now() - 30 * 86400000,
    },
    {
      id: 'g2',
      title: 'ورزش و روتین سلامتی روزانه',
      type: 'short_term',
      status: 'active',
      created_at: Date.now() - 20 * 86400000,
    },
    {
      id: 'g3',
      title: 'مطالعه کتاب‌های مهندسی نرم‌افزار',
      type: 'long_term',
      status: 'active',
      created_at: Date.now() - 15 * 86400000,
    },
  ];

  const tasks: Task[] = [];
  let idCounter = 1;

  // 1. Today's tasks (T-0)
  const t0 = getRelativeIso(0, boundaryHour);
  tasks.push(
    {
      id: 't' + idCounter++,
      title: 'طراحی سیستم فرم و اعتبارسنجی با Zod و React Hook Form',
      category: 'growth',
      goal_id: 'g1',
      status: 'done',
      note: 'تست یکپارچگی ارورها و وضعیت‌های اعتبارسنجی',
      logical_date: t0,
      due_date: t0,
      ignored: false,
      created_at: Date.now() - 3600000,
      move_count: 0,
    },
    {
      id: 't' + idCounter++,
      title: 'بررسی و پیاده‌سازی Custom Hook برای تقویم جلالی',
      category: 'growth',
      goal_id: 'g1',
      status: 'pending',
      note: 'محاسبه سال‌های کبیسه و جابجایی ماه‌ها',
      logical_date: t0,
      due_date: null,
      ignored: false,
      created_at: Date.now() - 2000000,
      move_count: 0,
    },
    {
      id: 't' + idCounter++,
      title: '۴۵ دقیقه ورزش هوازی و تمرینات کششی',
      category: 'daily',
      goal_id: 'g2',
      status: 'done',
      note: 'همراه با پادکست فرانت‌اند',
      logical_date: t0,
      due_date: null,
      ignored: false,
      created_at: Date.now() - 4000000,
      move_count: 0,
    },
    {
      id: 't' + idCounter++,
      title: 'مطالعه ۳۰ صفحه از کتاب Clean Architecture',
      category: 'daily',
      goal_id: 'g3',
      status: 'pending',
      note: 'فصل ۳: اصول طراحی لایه‌های دامین',
      logical_date: t0,
      due_date: null,
      ignored: false,
      created_at: Date.now() - 1000000,
      move_count: 0,
    },
  );

  // 2. Yesterday: overdue + completed tasks (T-1)
  const t1 = getRelativeIso(-1, boundaryHour);
  tasks.push(
    {
      id: 't' + idCounter++,
      title: 'حل ۲ مسئله الگوریتمی لیت‌کد (مبحث گراف و DFS)',
      category: 'growth',
      goal_id: 'g1',
      status: 'pending',
      note: 'مسئله Number of Islands',
      logical_date: t1,
      due_date: t1,
      ignored: false,
      created_at: Date.now() - 86400000,
      move_count: 0,
    },
    {
      id: 't' + idCounter++,
      title: 'بازبینی و مستندسازی API تسک‌ها',
      category: 'growth',
      goal_id: 'g1',
      status: 'done',
      note: 'تعریف تایپ‌های ورودی و خروجی در Swagger',
      logical_date: t1,
      due_date: null,
      ignored: false,
      created_at: Date.now() - 90000000,
      move_count: 0,
    },
    {
      id: 't' + idCounter++,
      title: 'مرور هفتگی اهداف و بک‌آپ دیتابیس',
      category: 'daily',
      goal_id: null,
      status: 'done',
      note: '',
      logical_date: t1,
      due_date: null,
      ignored: false,
      created_at: Date.now() - 95000000,
      move_count: 0,
    },
  );

  // 3. Past history (T-2 .. T-14) so calendar and charts have data
  const mockTitlesGrowth = [
    'ریفکتور کامپوننت‌های UI با Tailwind CSS',
    'پیاده‌سازی تست واحد با Vitest و React Testing Library',
    'کانفیگ ابزار Bundler و بهینه‌سازی Chunks در Vite',
    'بررسی قابلیت‌های جدید React 19 و Actions',
    'طراحی دیتابیس و مدل‌سازی روابط Relational',
    'بهینه‌سازی پرفورمنس رندرینگ با useMemo و useCallback',
    'پیکربندی ESLint و Prettier برای تیم',
  ];

  const mockTitlesDaily = [
    'نوشتن گزارش روزانه و ثبت تسک‌های فردا',
    '۲۰ دقیقه مدیتیشن و تمرکز صبحگاهی',
    'پیاده‌روی و نوشیدن ۲ لیتر آب',
    'مرور کلمات تخصصی زبان انگلیسی',
    'مرتب‌سازی و پاکسازی دسکتاپ و بوکمارک‌ها',
  ];

  for (let i = 2; i <= 14; i++) {
    const iso = getRelativeIso(-i, boundaryHour);

    tasks.push({
      id: 't' + idCounter++,
      title: mockTitlesGrowth[i % mockTitlesGrowth.length],
      category: 'growth',
      goal_id: 'g1',
      status: i % 3 === 0 ? 'pending' : 'done',
      note: '',
      logical_date: iso,
      due_date: null,
      ignored: true,
      created_at: Date.now() - i * 86400000,
      move_count: 0,
    });

    tasks.push({
      id: 't' + idCounter++,
      title: mockTitlesDaily[i % mockTitlesDaily.length],
      category: 'daily',
      goal_id: i % 2 === 0 ? 'g2' : 'g3',
      status: i % 4 === 0 ? 'pending' : 'done',
      note: '',
      logical_date: iso,
      due_date: null,
      ignored: true,
      created_at: Date.now() - i * 86400000,
      move_count: 0,
    });
  }

  return { goals, tasks };
}
