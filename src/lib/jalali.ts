/**
 * Jalali (Persian) calendar conversion utilities.
 * Ported from the prototype algorithm (prototype/index.html lines 597-711).
 */

export interface JalaliDate {
  jy: number;
  jm: number;
  jd: number;
}

interface GregorianDate {
  gy: number;
  gm: number;
  gd: number;
}

function jalCal(jy: number): { leap: number; march: number } {
  const breaks = [
    -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097, 2192, 2262,
    2324, 2394, 2456, 3178,
  ];
  const bl = breaks.length;
  const gy = jy + 621;
  let leapJ = -14;
  let jp = breaks[0];
  let jm: number;
  let jump = 0;
  let leap: number;
  let n: number;
  let i: number;

  if (jy < jp || jy >= breaks[bl - 1]) throw new Error('Invalid Jalali year');

  for (i = 1; i < bl; i += 1) {
    jm = breaks[i];
    jump = jm - jp;
    if (jy < jm) break;
    leapJ = leapJ + Math.floor(jump / 33) * 8 + Math.floor(((jump % 33) + 3) / 4);
    jp = jm;
  }
  n = jy - jp;
  leapJ = leapJ + Math.floor(n / 33) * 8 + Math.floor(((n % 33) + 3) / 4);
  if (jump % 33 === 4 && jump - n === 4) leapJ += 1;
  const leapG = Math.floor(gy / 4) - Math.floor(((Math.floor(gy / 100) + 1) * 3) / 4) - 150;
  const march = 20 + leapJ - leapG;
  if (jump - n < 6) n = n - jump + Math.floor((jump + 4) / 33) * 33;
  leap = (((n + 1) % 33) - 1) % 4;
  if (leap === -1) leap = 4;
  return { leap, march };
}

function g2d(gy: number, gm: number, gd: number): number {
  let d =
    Math.floor(((gy + Math.floor((gm - 8) / 6) + 100100) * 1461) / 4) +
    Math.floor((153 * ((gm + 9) % 12) + 2) / 5) +
    gd -
    34840408;
  d = d - Math.floor((Math.floor((gy + 100100 + Math.floor((gm - 8) / 6)) / 100) * 3) / 4) + 752;
  return d;
}

function d2g(d: number): GregorianDate {
  const j = 4 * d + 139364 + Math.floor(((4 * d + 183187) / 146097) * 3) / 4 * 4 - 3908;
  const i = Math.floor((j % 1461) / 4) * 5 + 308;
  const gd = Math.floor((i % 153) / 5) + 1;
  const gm = ((Math.floor(i / 153) + 2) % 12) + 1;
  const gy = Math.floor(j / 1461) - 100100 + Math.floor((8 - gm) / 6);
  return { gy, gm, gd };
}

function j2d(jy: number, jm: number, jd: number): number {
  const r = jalCal(jy);
  return g2d(jy + 621, 3, r.march) + (jm - 1) * 31 - Math.floor(jm / 7) * (jm - 7) + jd - 1;
}

function d2j(d: number): JalaliDate {
  const g = d2g(d);
  let jy = g.gy - 621;
  let r = jalCal(jy);
  let k = d - g2d(g.gy, 3, r.march);
  let jm: number;
  let jd: number;

  if (k >= 0) {
    if (k <= 185) {
      jm = 1 + Math.floor(k / 31);
      jd = (k % 31) + 1;
      return { jy, jm, jd };
    }
    k -= 186;
  } else {
    jy -= 1;
    r = jalCal(jy);
    k += 179 + (r.leap === 1 ? 1 : 0);
    if (r.leap === 1) k += 1;
  }
  jm = 7 + Math.floor(k / 30);
  jd = (k % 30) + 1;
  return { jy, jm, jd };
}

export function toJalali(isoString: string | null | undefined): JalaliDate {
  if (!isoString) return { jy: 1403, jm: 1, jd: 1 };
  const [y, m, d] = isoString.split('-').map(Number);
  const jd = g2d(y, m, d);
  return d2j(jd);
}

export function jToDate(jy: number, jm: number, jd: number): string {
  const d = j2d(jy, jm, jd);
  const g = d2g(d);
  const mm = String(g.gm).padStart(2, '0');
  const dd = String(g.gd).padStart(2, '0');
  return `${g.gy}-${mm}-${dd}`;
}

export function jalaliMonthLength(jy: number, jm: number): number {
  if (jm <= 6) return 31;
  if (jm <= 11) return 30;
  return jalCal(jy).leap === 1 ? 30 : 29;
}

export const JALALI_MONTH_NAMES = [
  '',
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
] as const;

const PERSIAN_WEEKDAYS = [
  'یکشنبه',
  'دوشنبه',
  'سه‌شنبه',
  'چهارشنبه',
  'پنج‌شنبه',
  'جمعه',
  'شنبه',
] as const;

export function getPersianWeekday(isoString: string): string {
  if (!isoString) return '';
  const [y, m, d] = isoString.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return PERSIAN_WEEKDAYS[dateObj.getDay()];
}

export function formatJalaliReadable(isoString: string | null | undefined): string {
  if (!isoString) return '';
  const j = toJalali(isoString);
  return `${j.jd} ${JALALI_MONTH_NAMES[j.jm]} ${j.jy}`;
}

export function formatFullJalaliWithWeekday(isoString: string | null | undefined): string {
  if (!isoString) return '';
  const weekday = getPersianWeekday(isoString);
  const j = toJalali(isoString);
  return `${weekday}، ${j.jd} ${JALALI_MONTH_NAMES[j.jm]} ${j.jy}`;
}
