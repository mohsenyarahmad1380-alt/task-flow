import type { ReactNode } from 'react';
import { Doughnut } from 'react-chartjs-2';

import { cn, fa } from '@/lib/format';

interface DonutCardProps {
  title: string;
  comment: string;
  pct: number | null;
  done: number;
  total: number;
  /** Accent color used for the filled arc */
  accentColor: string;
  tone: 'brand' | 'daily';
  icon: ReactNode;
}

/** One breakdown item (growth or daily) with a ring chart and completion stats. */
export function DonutCard({ title, comment, pct, done, total, accentColor, tone, icon }: DonutCardProps) {
  const data = {
    datasets: [
      {
        data: pct !== null ? [pct, 100 - pct] : [0, 100],
        backgroundColor: pct !== null ? [accentColor, '#e2ecf8'] : ['#e2ecf8', '#e2ecf8'],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-line bg-softblue/60 p-3.5">
      <div className="relative h-24 w-24 shrink-0">
        <Doughnut
          data={data}
          options={{
            cutout: '75%',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { tooltip: { enabled: false } },
          }}
        />
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center text-xs font-bold',
            tone === 'brand' ? 'text-brand-800' : 'text-daily',
          )}
        >
          {pct !== null ? `${fa(pct)}٪` : '—'}
        </div>
      </div>

      <div className="flex-1">
        <div
          className={cn(
            'flex items-center gap-1.5 text-xs font-bold',
            tone === 'brand' ? 'text-brand-800' : 'text-daily',
          )}
        >
          {icon}
          <span>{title}</span>
        </div>
        <p className="mt-1 text-xs text-subtext">
          {fa(done)} از {fa(total)} کار انجام شده
        </p>
        <p
          className={cn(
            'mt-1 text-[11px] font-medium',
            tone === 'brand' ? 'text-brand-700/80' : 'text-daily/80',
          )}
        >
          {comment}
        </p>
      </div>
    </div>
  );
}
