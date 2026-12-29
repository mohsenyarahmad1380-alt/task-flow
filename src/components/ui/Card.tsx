import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/format';

/** White surface card matching the prototype's look. */
export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('rounded-2xl border border-line bg-surface p-5 shadow-sm', className)}
      {...rest}
    />
  );
}
