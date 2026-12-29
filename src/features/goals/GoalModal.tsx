import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { useAppStore } from '@/store/useAppStore';
import { Modal } from '@/components/ui/Modal';
import { Field, inputCls } from '@/components/ui/Field';
import { Button } from '@/components/ui/Button';

const goalSchema = z.object({
  title: z.string().trim().min(1, 'عنوان هدف را وارد کنید'),
  type: z.enum(['long_term', 'short_term']),
});

type GoalFormValues = z.infer<typeof goalSchema>;

export function GoalModal() {
  const open = useAppStore((s) => s.ui.goalModalOpen);
  const closeGoalModal = useAppStore((s) => s.closeGoalModal);
  const addGoal = useAppStore((s) => s.addGoal);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GoalFormValues>({
    resolver: zodResolver(goalSchema),
    defaultValues: { title: '', type: 'long_term' },
  });

  useEffect(() => {
    if (open) reset({ title: '', type: 'long_term' });
  }, [open, reset]);

  const onSubmit = (values: GoalFormValues) => {
    addGoal(values);
    closeGoalModal();
  };

  return (
    <Modal
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) closeGoalModal();
      }}
      title="تعریف هدف کلیدی جدید"
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3 text-xs">
        <Field label="عنوان هدف" htmlFor="goal-title" required error={errors.title?.message}>
          <input
            id="goal-title"
            type="text"
            placeholder="مثال: تسلط بر معماری React و Next.js"
            className={inputCls}
            {...register('title')}
          />
        </Field>

        <Field label="نوع هدف" htmlFor="goal-type" required>
          <select id="goal-type" className={inputCls} {...register('type')}>
            <option value="long_term">هدف بلندمدت (چند ماهه / سالانه)</option>
            <option value="short_term">هدف کوتاه‌مدت (ماه جاری / فصلی)</option>
          </select>
        </Field>

        <div className="flex items-center justify-end gap-2 border-t border-line pt-3">
          <Button variant="secondary" onClick={closeGoalModal}>
            انصراف
          </Button>
          <Button type="submit">ایجاد هدف</Button>
        </div>
      </form>
    </Modal>
  );
}
