import { cn } from '@/lib/format';

export interface PillTabOption<T extends string> {
  value: T;
  label: string;
}

interface PillTabsProps<T extends string> {
  options: PillTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: 'sm' | 'md';
}

/** Segmented filter / period switcher used in tasks and charts views. */
export function PillTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'sm',
}: PillTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex items-center gap-1.5 rounded-2xl border border-line bg-softblue p-1 text-xs font-medium"
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'cursor-pointer rounded-xl transition',
              size === 'sm' ? 'px-3 py-1.5' : 'px-4 py-2',
              active
                ? 'bg-brand-800 font-semibold text-white shadow-xs'
                : 'text-subtext hover:text-bodytext',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
