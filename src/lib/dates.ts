/**
 * Logical day helpers.
 * A "logical day" starts at `boundaryHour` in the morning, so night owls
 * still count tasks created after midnight as yesterday.
 */

function toIso(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getRelativeIso(dayOffset: number, boundaryHour: number): string {
  const now = new Date();
  if (now.getHours() < boundaryHour) {
    now.setDate(now.getDate() - 1);
  }
  now.setDate(now.getDate() + dayOffset);
  return toIso(now);
}

export function getLogicalToday(boundaryHour: number): string {
  return getRelativeIso(0, boundaryHour);
}

export function getTomorrowIso(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  dateObj.setDate(dateObj.getDate() + 1);
  return toIso(dateObj);
}

/** Parses an ISO date (yyyy-mm-dd) into a local Date object (no UTC shift). */
export function isoToLocalDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Formats a local Date object as ISO date (yyyy-mm-dd). */
export function localDateToIso(date: Date): string {
  return toIso(date);
}
