import type { ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/format';

interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
  /** Tailwind max-width class, e.g. "max-w-lg" */
  maxWidth?: string;
}

/** Accessible modal built on Radix Dialog (ESC, backdrop click, focus trap). */
export function Modal({ open, onOpenChange, title, children, maxWidth = 'max-w-lg' }: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
        <Dialog.Content
          className={cn(
            'custom-scrollbar fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-line bg-surface p-6 shadow-2xl',
            maxWidth,
          )}
        >
          <div className="flex items-center justify-between border-b border-line pb-3">
            <Dialog.Title className="text-base font-bold text-bodytext">{title}</Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="بستن"
                className="cursor-pointer rounded-lg p-1 text-subtext transition hover:text-bodytext"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>
          <div className="pt-4">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
