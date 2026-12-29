<!-- Created by zaribafAI Code on 2026-12-29. Edit freely: this file is read at the start of every task. -->

# پروژه تسک فلو — مسیر من

## What it is
Persian RTL task/goal manager «مسیر من» (Task Flow). A React SPA with 5 views (tasks dashboard, Jalali calendar, charts, goals, settings), logical-day boundary, overdue handling and localStorage persistence. It is the React/TS rewrite of the original single-file prototype, kept at `prototype/index.html` as design reference.

## Tech stack
- React 19 + TypeScript + Vite 8 (`@vitejs/plugin-react`), path alias `@/*` -> `src/*`
- Tailwind CSS v4 via `@tailwindcss/vite`; design tokens in `src/index.css` under `@theme` (brand-50..950, canvas, surface, softblue, line, subtext, bodytext, growth, daily, alert)
- Zustand 5 + `persist` middleware (key `taskflow_react_v1`, only tasks/goals/settings persisted, ui state is not)
- react-hook-form + zod (+ `@hookform/resolvers`), Radix Dialog for modals
- react-multi-date-picker (Persian calendar; import default `DatePicker` + named `DateObject`), `@aliasadollahi/jalali-datepicker` (`JalaliMonthGrid` for the calendar view), react-chartjs-2 + chart.js, lucide-react icons, `@fontsource/vazirmatn` weights 400/500/600/700

## Structure
- `index.html` — Vite entry (`lang="fa" dir="rtl"`), loads `/src/main.tsx`
- `src/App.tsx` — app shell: Sidebar + Header + active view from `ui.currentView`
- `src/types.ts` — Task, Goal, Settings, UiState, TaskInput, GoalInput and unions
- `src/domain/progress.ts` — pure logic: `progressOf`, `overallOf`, `getOverdueTasks`, `goalProgress`
- `src/lib/` — `jalali.ts` (conversion/format, ported from prototype), `dates.ts` (logical day, `getLogicalToday(hour)`), `dateObject.ts` (DatePicker helpers), `mockData.ts`, `format.ts` (`fa()`, `cn()`), `id.ts`
- `src/store/useAppStore.ts` — single Zustand store with all UI/task/goal/settings actions; modal open state lives in `ui.taskModal` / `ui.goalModalOpen`
- `src/components/ui/` — Button, Card, Modal (Radix), Field/inputCls/FormError, PillTabs, IconButton, EmptyState
- `src/features/layout/` — Sidebar (nav + today summary), Header (search, Jalali DatePicker, new task button)
- `src/features/tasks/` — TasksView, MetricCards, OverdueBanner, TaskList, TaskItem, TaskModal
- `src/features/calendar/CalendarView.tsx` — ready-made month grid `JalaliMonthGrid` from `@aliasadollahi/jalali-datepicker` (weeks="auto", `renderDay` custom cell, `onDayClick` opens the day in tasks view); themed via `--jdp-*` CSS vars in `.taskflow-calendar` (`src/index.css`)
- `src/features/charts/` — ChartsView (weekly/monthly bar), DonutCard
- `src/features/goals/` — GoalsView, GoalCard, GoalModal
- `src/features/settings/SettingsView.tsx` — boundary hour select, reset sample data, clear data
- `prototype/index.html` — original prototype (read-only reference)

## Commands
- `npm install`
- `npm run dev` — Vite dev server (never run it in the foreground from an agent command)
- `npm run build` — `tsc --noEmit && vite build`
- `npm run typecheck` — `tsc --noEmit`
- `npm run preview`

## Remote
- GitHub: https://github.com/mohsenyarahmad1380-alt/task-flow (branch `main`, HTTPS push works with the stored credential; set `$env:GIT_TERMINAL_PROMPT='0'` before pushing).

## Notes for the assistant
- UI copy, comments and commit messages follow the existing style; user-facing text is Persian, plain, without diacritics.
- Numbers shown in Persian digits via `fa()` from `src/lib/format.ts`.
- Dates are stored as ISO `yyyy-mm-dd` strings; convert with `@/lib/jalali` and `@/lib/dates`, never with UTC parsing.
- Tailwind v4: custom colors are `@theme` tokens, no tailwind.config file. TypeScript 7 rejects `baseUrl`; use `paths` only.
- Keep `prototype/index.html` untouched; it is the design reference.

For the current state of the work (what is done, decisions, what is left) see `zaribafAI.summary.md`.
