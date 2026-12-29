import { useState } from 'react';

import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Field, inputCls } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';

const BOUNDARY_OPTIONS = [
  { value: 0, label: 'ساعت ۱۲:۰۰ نیمه‌شب (رسمی)' },
  { value: 2, label: 'ساعت ۲:۰۰ بامداد' },
  { value: 3, label: 'ساعت ۳:۰۰ بامداد' },
  { value: 4, label: 'ساعت ۴:۰۰ بامداد (پیش‌فرض هوشمند)' },
  { value: 5, label: 'ساعت ۵:۰۰ بامداد' },
];

export function SettingsView() {
  const boundaryHour = useAppStore((s) => s.settings.boundaryHour);
  const setBoundaryHour = useAppStore((s) => s.setBoundaryHour);
  const resetToSampleData = useAppStore((s) => s.resetToSampleData);
  const clearAllData = useAppStore((s) => s.clearAllData);

  const [feedback, setFeedback] = useState<string | null>(null);

  const handleBoundaryChange = (value: string) => {
    setBoundaryHour(Number(value));
    setFeedback('ساعت مرز روز منطقی با موفقیت ذخیره شد.');
  };

  const handleReset = () => {
    if (!confirm('آیا مایلید داده‌های نمونه پیش‌فرض بارگذاری شوند؟')) return;
    resetToSampleData();
    setFeedback('داده‌های آزمایشی غنی بارگذاری شدند.');
  };

  const handleClear = () => {
    if (!confirm('تمامی داده‌ها پاک خواهند شد. آیا مطمئن هستید؟')) return;
    clearAllData();
    setFeedback('همه اطلاعات پاک شد. می‌توانید از نو شروع کنید.');
  };

  return (
    <div className="space-y-6">
      <Card className="mx-auto max-w-2xl space-y-6 p-6">
        <div className="border-b border-line pb-4">
          <h3 className="text-lg font-bold text-bodytext">تنظیمات سیستم</h3>
          <p className="text-xs text-subtext">
            پیکربندی مرز ساعت پایان روز و مدیریت داده‌های ذخیره‌شده در مرورگر
          </p>
        </div>

        <div className="space-y-4">
          <Field
            label="ساعت پایان روز منطقی (Logical Day Boundary)"
            htmlFor="setting-boundary-hour"
            hint="تعیین می‌کند روز جدید از چه ساعتی از بامداد آغاز شود (برای شب‌زنده‌داران)."
          >
            <select
              id="setting-boundary-hour"
              value={boundaryHour}
              onChange={(e) => handleBoundaryChange(e.target.value)}
              className={inputCls}
            >
              {BOUNDARY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </Field>

          <div className="space-y-3 border-t border-line pt-4">
            <h4 className="text-xs font-bold text-bodytext">
              مدیریت داده‌های دیتابیس لوکال (localStorage)
            </h4>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="soft" onClick={handleReset}>
                بازنشانی به داده‌های نمونه غنی
              </Button>
              <Button
                variant="secondary"
                onClick={handleClear}
                className="border-rose-200 bg-rose-50 text-alert hover:bg-rose-100"
              >
                پاک‌سازی کل اطلاعات
              </Button>
            </div>
          </div>

          {feedback && (
            <p
              role="status"
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700"
            >
              {feedback}
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}
