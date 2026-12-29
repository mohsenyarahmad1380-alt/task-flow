import { useMemo } from 'react';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { CircleCheck, TrendingUp } from 'lucide-react';

import { useAppStore } from '@/store/useAppStore';
import { getRelativeIso } from '@/lib/dates';
import { fa } from '@/lib/format';
import { JALALI_MONTH_NAMES, toJalali } from '@/lib/jalali';
import { overallOf, progressOf } from '@/domain/progress';
import { Card } from '@/components/ui/Card';
import { PillTabs } from '@/components/ui/PillTabs';
import { DonutCard } from './DonutCard';
import type { ChartPeriod } from '@/types';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const PERIOD_OPTIONS: { value: ChartPeriod; label: string }[] = [
  { value: 'weekly', label: 'هفتگی (۷ روز گذشته)' },
  { value: 'monthly', label: 'ماهانه (۳۰ روز اخیر)' },
];

export function ChartsView() {
  const tasks = useAppStore((s) => s.tasks);
  const period = useAppStore((s) => s.ui.chartPeriod);
  const setChartPeriod = useAppStore((s) => s.setChartPeriod);
  const boundaryHour = useAppStore((s) => s.settings.boundaryHour);

  const isWeekly = period === 'weekly';
  const numDays = isWeekly ? 7 : 30;

  const { dates, labels, growthData, dailyData } = useMemo(() => {
    const dayList: string[] = [];
    const labelList: string[] = [];
    const growth: number[] = [];
    const daily: number[] = [];

    for (let i = numDays - 1; i >= 0; i--) {
      const iso = getRelativeIso(-i, boundaryHour);
      dayList.push(iso);

      const j = toJalali(iso);
      labelList.push(`${j.jd} ${JALALI_MONTH_NAMES[j.jm]}`);

      const gPct = progressOf(tasks, iso, 'growth');
      const dPct = progressOf(tasks, iso, 'daily');
      growth.push(gPct ?? 0);
      daily.push(dPct ?? 0);
    }

    return { dates: dayList, labels: labelList, growthData: growth, dailyData: daily };
  }, [tasks, numDays, boundaryHour]);

  const growthAgg = overallOf(tasks, dates, 'growth');
  const dailyAgg = overallOf(tasks, dates, 'daily');

  const barData: ChartData<'bar'> = {
    labels,
    datasets: [
      {
        label: 'کارهای رشد و کاری (٪)',
        data: growthData,
        backgroundColor: '#0c2b5e',
        borderRadius: 6,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
      {
        label: 'کارهای روزمره (٪)',
        data: dailyData,
        backgroundColor: '#0284c7',
        borderRadius: 6,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
    ],
  };

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        rtl: true,
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${ctx.formattedValue}٪`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 25,
          callback: (value) => `${value}٪`,
          font: { family: 'Vazirmatn', size: 10 },
          color: '#7c8ea6',
        },
        grid: { color: '#eef4fb' },
      },
      x: {
        ticks: {
          font: { family: 'Vazirmatn', size: 10 },
          color: '#7c8ea6',
        },
        grid: { display: false },
      },
    },
  };

  return (
    <div className="space-y-6">
      {/* Period switcher */}
      <Card className="p-4">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-bold text-bodytext">تحلیل آماری و نمودارهای پیشرفت</h3>
            <p className="text-xs text-subtext">
              نمودارهای میله‌ای به‌همراه دونات‌های تفکیکی کارهای رشد و روزمره
            </p>
          </div>
          <PillTabs
            ariaLabel="بازه زمانی نمودار"
            size="md"
            options={PERIOD_OPTIONS}
            value={period}
            onChange={setChartPeriod}
          />
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Bar chart */}
        <Card className="flex flex-col justify-between lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="text-sm font-bold text-bodytext">
              {isWeekly ? 'پیشرفت روزانه در ۷ روز گذشته' : 'پیشرفت روزانه در ۳۰ روز اخیر'}
            </h4>
            <div className="flex items-center gap-3 text-xs text-subtext">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-md bg-brand-800" /> کاری
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-md bg-daily" /> روزانه
              </span>
            </div>
          </div>
          <div className="h-72 w-full">
            <Bar data={barData} options={barOptions} />
          </div>
        </Card>

        {/* Donuts */}
        <Card className="flex flex-col justify-between gap-5">
          <h4 className="border-b border-line pb-3 text-sm font-bold text-bodytext">
            تفکیک کل دوره
          </h4>

          <DonutCard
            title="کارهای رشد و کاری"
            comment="درصد موفقیت تجمیعی"
            pct={growthAgg.pct}
            done={growthAgg.done}
            total={growthAgg.total}
            accentColor="#0c2b5e"
            tone="brand"
            icon={<TrendingUp className="h-4 w-4" />}
          />

          <DonutCard
            title="کارهای روزمره و عادات"
            comment="درصد موفقیت تجمیعی"
            pct={dailyAgg.pct}
            done={dailyAgg.done}
            total={dailyAgg.total}
            accentColor="#0284c7"
            tone="daily"
            icon={<CircleCheck className="h-4 w-4" />}
          />

          <p className="text-[11px] text-subtext">
            تعداد روزهای بررسی‌شده: {fa(dates.length)} روز
          </p>
        </Card>
      </div>
    </div>
  );
}

