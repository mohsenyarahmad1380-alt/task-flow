import type { ReactNode } from 'react';
import { cn } from '@/lib/format';

/** Dashed empty-state box used when a list has no items. */
export function EmptyState({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-dashed border-line bg-softblue/50 px-4 py-10 text-center text-xs text-subtext',
        className,
      )}
    >
      {children}
    </div>
  );
}
