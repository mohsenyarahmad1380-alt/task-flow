import { useEffect } from 'react';
import { Controller, useForm, type Control, type FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import DatePicker, { type DateObject } from 'react-multi-date-picker';

import { useAppStore } from '@/store/useAppStore';
import {
  dateObjectToIso,
  isoToDateObject,
  persianCalendar,
  persianLocale,
  pickerInputClass,
} from '@/lib/dateObject';
import { Modal } from '@/components/ui/Modal';
import { Field, inputCls } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';

const taskSchema = z.object({
  title: z.string().trim().min(1, 'عنوان کار را وارد کنید'),
  category: z.enum(['growth', 'daily']),
  goal_id: z.string(),
  logical_date: z.string().min(1, 'تاریخ انجام کار را مشخص کنید'),
  due_date: z.string(),
  note: z.string(),
});

type TaskFormValues = z.infer<typeof taskSchema>;

function pickSingle(date: DateObject | DateObject[] | null): DateObject | null {
  if (!date) return null;
  return Array.isArray(date) ? (date[0] ?? null) : date;
}

export function TaskModal() {
  const open = useAppStore((s) => s.ui.taskModal.open);
  const editingId = useAppStore((s) => s.ui.taskModal.editingId);
  const closeTaskModal = useAppStore((s) => s.closeTaskModal);
  const tasks = useAppStore((s) => s.tasks);
  const goals = useAppStore((s) => s.goals);
  const selectedDate = useAppStore((s) => s.ui.selectedDate);
  const addTask = useAppStore((s) => s.addTask);
  const updateTask = useAppStore((s) => s.updateTask);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      category: 'growth',
      goal_id: '',
      logical_date: selectedDate,
      due_date: '',
      note: '',
    },
  });

  // Fill the form whenever the modal opens (new or editing)
  useEffect(() => {
    if (!open) return;
    const editing = editingId ? tasks.find((t) => t.id === editingId) : undefined;
    if (editing) {
      reset({
        title: editing.title,
        category: editing.category,
        goal_id: editing.goal_id ?? '',
        logical_date: editing.logical_date,
        due_date: editing.due_date ?? '',
        note: editing.note,
      });
    } else {
      reset({
        title: '',
        category: 'growth',
        goal_id: '',
        logical_date: selectedDate,
        due_date: '',
        note: '',
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, editingId]);

  const activeGoals = goals.filter((g) => g.status === 'active');

  const onSubmit = (values: TaskFormValues) => {
    const payload = {
      title: values.title,
      category: values.category,
      goal_id: values.goal_id || null,
      logical_date: values.logical_date,
      due_date: values.due_date || null,
      note: values.note,
    };
    if (editingId) updateTask(editingId, payload);
    else addTask(payload);
    closeTaskModal();
  };

  return (
    <Modal
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) closeTaskModal();
      }}
      title={editingId ? 'ویرایش فعالیت' : 'تعریف فعالیت جدید'}
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3 text-xs">
        <Field label="عنوان کار" htmlFor="task-title" required error={errors.title?.message}>
          <input
            id="task-title"
            type="text"
            placeholder="مثال: پیاده‌سازی کامپوننت مودال و اعتبارسنجی فرم"
            className={inputCls}
            {...register('title')}
          />
        </Field>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="دسته‌بندی فعالیت" htmlFor="task-category" required>
            <select id="task-category" className={inputCls} {...register('category')}>
              <option value="growth">کاری و پیشرفت (Growth)</option>
              <option value="daily">کارهای روزمره (Daily)</option>
            </select>
          </Field>

          <Field label="اتصال به هدف کلیدی (اختیاری)" htmlFor="task-goal">
            <select id="task-goal" className={inputCls} {...register('goal_id')}>
              <option value="">بدون هدف (مستقل)</option>
              {activeGoals.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.type === 'long_term' ? 'بلندمدت' : 'کوتاه‌مدت'}: {g.title}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <ModalDateFields control={control} errors={errors} />

        <Field label="یادداشت و جزئیات (اختیاری)" htmlFor="task-note">
          <textarea
            id="task-note"
            rows={3}
            placeholder="توضیحات تکمیلی یا چک‌لیست جزئی..."
            className={inputCls}
            {...register('note')}
          />
        </Field>

        <div className="flex items-center justify-end gap-2 border-t border-line pt-3">
          <Button variant="secondary" onClick={closeTaskModal}>
            انصراف
          </Button>
          <Button type="submit">ذخیره کار</Button>
        </div>
      </form>
    </Modal>
  );
}

/** Persian date pickers for logical date and optional due date */
function ModalDateFields({
  control,
  errors,
}: {
  control: Control<TaskFormValues>;
  errors: FieldErrors<TaskFormValues>;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Field label="تاریخ انجام (روز منطقی)" required error={errors.logical_date?.message}>
        <Controller
          control={control}
          name="logical_date"
          render={({ field }) => (
            <DatePicker
              value={isoToDateObject(field.value)}
              onChange={(date: DateObject | DateObject[] | null) => {
                const picked = pickSingle(date);
                if (picked) field.onChange(dateObjectToIso(picked));
              }}
              calendar={persianCalendar}
              locale={persianLocale}
              calendarPosition="bottom-right"
              containerClassName="w-full"
              inputClass={pickerInputClass}
            />
          )}
        />
      </Field>

      <Field label="مهلت قطعی / سررسید (اختیاری)" error={errors.due_date?.message}>
        <Controller
          control={control}
          name="due_date"
          render={({ field }) => (
            <div className="flex items-center gap-1.5">
              <div className="flex-1">
                <DatePicker
                  value={isoToDateObject(field.value)}
                  onChange={(date: DateObject | DateObject[] | null) => {
                    const picked = pickSingle(date);
                    field.onChange(picked ? dateObjectToIso(picked) : '');
                  }}
                  calendar={persianCalendar}
                  locale={persianLocale}
                  calendarPosition="bottom-right"
                  containerClassName="w-full"
                  inputClass={pickerInputClass}
                />
              </div>
              {field.value && (
                <button
                  type="button"
                  onClick={() => field.onChange('')}
                  className="shrink-0 cursor-pointer rounded-lg border border-line px-2 py-2 text-[11px] text-subtext transition hover:bg-softblue"
                >
                  حذف
                </button>
              )}
            </div>
          )}
        />
      </Field>
    </div>
  );
}
