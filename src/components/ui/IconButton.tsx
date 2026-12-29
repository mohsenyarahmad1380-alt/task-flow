import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/format';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name, also shown as tooltip */
  label: string;
  tone?: 'default' | 'danger';
}

export function IconButton({ label, tone = 'default', className, ...rest }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'cursor-pointer rounded-lg p-1.5 transition',
        tone === 'danger'
          ? 'text-subtext hover:bg-rose-50 hover:text-alert'
          : 'text-subtext hover:bg-softblue hover:text-brand-800',
        className,
      )}
      {...rest}
    />
  );
}
