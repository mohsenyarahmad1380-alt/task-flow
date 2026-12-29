import { DateObject } from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';

import { isoToLocalDate, localDateToIso } from './dates';

export const persianCalendar = persian;
export const persianLocale = persian_fa;

/** ISO date (yyyy-mm-dd) -> DateObject in the Persian calendar */
export function isoToDateObject(isoDate: string | null | undefined): DateObject | undefined {
  if (!isoDate) return undefined;
  return new DateObject({
    date: isoToLocalDate(isoDate),
    calendar: persian,
    locale: persian_fa,
  });
}

/** DateObject picked by the user -> ISO date (yyyy-mm-dd) */
export function dateObjectToIso(date: DateObject): string {
  return localDateToIso(date.toDate());
}

/** Input style shared by the Persian date pickers */
export const pickerInputClass =
  'w-full bg-softblue border border-line text-xs text-bodytext font-medium rounded-2xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer';
