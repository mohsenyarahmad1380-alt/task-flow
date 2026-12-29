import type { ReactNode } from 'react';
import { cn } from '@/lib/format';

/** Shared input / select / textarea style */
export const inputCls =
  'w-full rounded-xl border border-line bg-softblue p-3 text-xs text-bodytext focus:outline-none focus:ring-2 focus:ring-brand-500';

interface FieldProps {
  label: string;
  htmlFor?: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export function Field({ label, htmlFor, required, error, hint, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1 block text-xs font-semibold text-bodytext">
        {label}
        {required && <span className="text-alert"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-[11px] text-subtext">{hint}</p>}
      {error && <p className="mt-1 text-[11px] font-medium text-alert">{error}</p>}
    </div>
  );
}

/** Small inline error box used inside modals / settings */
export function FormError({ children }: { children: ReactNode }) {
  return (
    <p
      role="alert"
      className={cn(
        'rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-alert',
      )}
    >
      {children}
    </p>
  );
}
