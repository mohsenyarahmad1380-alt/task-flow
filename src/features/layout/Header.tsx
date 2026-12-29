import { Plus, Search } from 'lucide-react';
import DatePicker, { DateObject } from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';

import { useAppStore } from '@/store/useAppStore';
import { getLogicalToday, isoToLocalDate, localDateToIso } from '@/lib/dates';
import { formatFullJalaliWithWeekday } from '@/lib/jalali';
import { Button } from '@/components/ui/Button';

export function Header() {
  const selectedDate = useAppStore((s) => s.ui.selectedDate);
  const setSelectedDate = useAppStore((s) => s.setSelectedDate);
  const searchQuery = useAppStore((s) => s.ui.searchQuery);
  const setSearchQuery = useAppStore((s) => s.setSearchQuery);
  const openNewTaskModal = useAppStore((s) => s.openNewTaskModal);
  const boundaryHour = useAppStore((s) => s.settings.boundaryHour);

  const today = getLogicalToday(boundaryHour);
  const dateText =
    selectedDate === today
      ? `امروز: ${formatFullJalaliWithWeekday(today)}`
      : `امروز: ${formatFullJalaliWithWeekday(today)} • نمایش برای: ${formatFullJalaliWithWeekday(selectedDate)}`;

  const pickerValue = new DateObject({
    date: isoToLocalDate(selectedDate),
    calendar: persian,
    locale: persian_fa,
  });

  return (
    <header className="flex flex-col items-stretch justify-between gap-4 border-b border-line bg-surface/80 p-6 backdrop-blur-md lg:flex-row lg:items-center">
      <div>
        <h2 className="text-xl font-bold text-bodytext md:text-2xl">
          روزتون پر از پیشرفت و تمرکز
        </h2>
        <p className="mt-1 text-xs text-subtext">{dateText}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 sm:w-64">
          <label htmlFor="search-input" className="sr-only">
            جستجوی سریع کارها
          </label>
          <input
            id="search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="جستجوی سریع کارها..."
            className="w-full rounded-2xl border border-line bg-softblue py-2.5 pr-10 pl-3 text-xs transition focus:bg-surface focus:ring-2 focus:ring-brand-500 focus:outline-none"
          />
          <Search className="absolute top-3 right-3.5 h-4 w-4 text-subtext" />
        </div>

        <DatePicker
          value={pickerValue}
          onChange={(date: DateObject | DateObject[] | null) => {
            if (!date) return;
            const picked = Array.isArray(date) ? date[0] : date;
            if (!picked) return;
            setSelectedDate(localDateToIso(picked.toDate()));
          }}
          calendar={persian}
          locale={persian_fa}
          calendarPosition="bottom-right"
          inputClass="w-32 bg-softblue border border-line text-xs text-bodytext font-medium rounded-2xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer"
        />

        <Button onClick={openNewTaskModal} className="shrink-0">
          <Plus className="h-4 w-4" />
          <span>کار جدید</span>
        </Button>
      </div>
    </header>
  );
}
