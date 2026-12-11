export type ClockUnit = 'hours' | 'minutes' | 'seconds';

export interface DateTimeRange {
  start: Date | null;
  end: Date | null;
}

export interface TimeParts {
  hours: number;
  minutes: number;
  seconds: number;
}

export function pad(value: number): string {
  return value < 10 ? `0${value}` : `${value}`;
}

/** Converts a 24h hour to the 12h display hour (1-12) and its period. */
export function to12h(hours: number): { hour: number; pm: boolean } {
  return { hour: hours % 12 === 0 ? 12 : hours % 12, pm: hours >= 12 };
}

/** Converts a 12h display hour (1-12) and period to a 24h hour. */
export function to24h(hour: number, pm: boolean): number {
  return (hour % 12) + (pm ? 12 : 0);
}

/**
 * Value for a point on the clock face. Angle is in degrees, clockwise from 12 o'clock.
 * In 24h mode the outer ring shows 12, 1-11 and the inner ring 0, 13-23.
 */
export function valueFromAngle(unit: ClockUnit, angle: number, hour12: boolean, inner: boolean): number {
  const normalized = ((angle % 360) + 360) % 360;
  if (unit !== 'hours') {
    return Math.round(normalized / 6) % 60;
  }
  const slot = Math.round(normalized / 30) % 12;
  if (hour12) {
    return slot === 0 ? 12 : slot;
  }
  if (inner) {
    return slot === 0 ? 0 : slot + 12;
  }
  return slot === 0 ? 12 : slot;
}

/** Angle in degrees (clockwise from 12 o'clock) of the hand for a unit value. */
export function angleFromValue(unit: ClockUnit, value: number): number {
  return unit === 'hours' ? (value % 12) * 30 : value * 6;
}

/** Whether a 24h hour value is drawn on the inner ring. */
export function isInnerHour(value: number): boolean {
  return value === 0 || value > 12;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function applyTime(date: Date, time: TimeParts): Date {
  const result = new Date(date);
  result.setHours(time.hours, time.minutes, time.seconds, 0);
  return result;
}

export function isSameDay(a: Date | null, b: Date | null): boolean {
  return (
    !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
  );
}

/** Weeks (Monday first) of a month; days outside of the month are null. */
export function monthGrid(year: number, month: number): Array<Array<Date | null>> {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<Date | null> = Array(offset).fill(null);
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(new Date(year, month, d));
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  const weeks: Array<Array<Date | null>> = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

const formatterCache = new Map<string, Intl.DateTimeFormat>();

function formatter(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${locale}|${JSON.stringify(options)}`;
  let cached = formatterCache.get(key);
  if (!cached) {
    cached = new Intl.DateTimeFormat(locale, options);
    formatterCache.set(key, cached);
  }
  return cached;
}

const hour12Cache = new Map<string, boolean>();

/** Whether the locale formats time with AM/PM. */
export function localeUsesHour12(locale: string): boolean {
  let cached = hour12Cache.get(locale);
  if (cached === undefined) {
    cached = !!formatter(locale, { hour: 'numeric' }).resolvedOptions().hour12;
    hour12Cache.set(locale, cached);
  }
  return cached;
}

export function formatDateTime(date: Date | null, locale: string, hour12: boolean, showSeconds: boolean): string {
  if (!date) {
    return '';
  }
  return formatter(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: showSeconds ? '2-digit' : undefined,
    hour12,
  }).format(date);
}

export function formatRange(range: DateTimeRange, locale: string, hour12: boolean, showSeconds: boolean): string {
  if (!range.start && !range.end) {
    return '';
  }
  return `${formatDateTime(range.start, locale, hour12, showSeconds)} - ${formatDateTime(range.end, locale, hour12, showSeconds)}`;
}

/** Maps locale specific digits (e.g. Arabic-Indic) to ASCII digits. */
function normalizeDigits(text: string, locale: string): string {
  const digits = new Intl.NumberFormat(locale, { useGrouping: false });
  let result = text;
  for (let i = 0; i < 10; i++) {
    const local = digits.format(i);
    if (local !== `${i}`) {
      result = result.split(local).join(`${i}`);
    }
  }
  return result;
}

/** The locale's AM and PM markers, taken from Intl so that every locale is supported. */
export function dayPeriods(locale: string): { am: string; pm: string } {
  const marker = (hour: number) =>
    formatter(locale, { hour: 'numeric', hour12: true })
      .formatToParts(new Date(2000, 0, 1, hour))
      .find(p => p.type === 'dayPeriod')?.value ?? '';
  return { am: marker(1), pm: marker(13) };
}

/** Parses text produced by formatDateTime (locale field order, optional seconds and AM/PM). */
export function parseDateTime(text: string, locale: string, hour12: boolean): Date | null {
  const order = formatter(locale, { year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(new Date(2000, 0, 1))
    .map(p => p.type)
    .filter(t => t === 'year' || t === 'month' || t === 'day');
  const normalized = normalizeDigits(text, locale);
  const numbers = normalized.match(/\d+/g)?.map(Number) ?? [];
  if (numbers.length < 5) {
    return null;
  }
  const [a, b, c, hour, minute, second = 0] = numbers;
  const fields: Record<string, number> = { [order[0]]: a, [order[1]]: b, [order[2]]: c };
  let hours = hour;
  if (hour12) {
    const { am, pm } = dayPeriods(locale);
    const lower = normalized.toLowerCase();
    const isPm = !!pm && lower.includes(pm.toLowerCase());
    const isAm = !!am && lower.includes(am.toLowerCase());
    if (hour < 1 || hour > 12 || isPm === isAm) {
      return null;
    }
    hours = to24h(hour, isPm);
  } else if (hour > 23) {
    return null;
  }
  const date = new Date(fields['year'], fields['month'] - 1, fields['day'], hours, minute, second);
  const valid =
    date.getFullYear() === fields['year'] &&
    date.getMonth() === fields['month'] - 1 &&
    date.getDate() === fields['day'] &&
    minute < 60 &&
    second < 60;
  return valid ? date : null;
}

export type RangeError = 'incomplete' | 'order' | 'min' | 'max';

/** The first rule a range violates, or null if it is valid or empty. */
export function rangeError(range: DateTimeRange, min?: Date | null, max?: Date | null): RangeError | null {
  if (!range.start && !range.end) {
    return null;
  }
  if (!range.start || !range.end) {
    return 'incomplete';
  }
  if (range.end < range.start) {
    return 'order';
  }
  if (min && range.start < min) {
    return 'min';
  }
  return max && range.end > max ? 'max' : null;
}

/** A valid range has both boundaries, end not before start and lies within min/max. */
export function isRangeValid(range: DateTimeRange, min?: Date | null, max?: Date | null): boolean {
  return !!range.start && !!range.end && rangeError(range, min, max) === null;
}

/** Coerces Date, ISO string or timestamp to a Date; invalid input becomes null. */
export function toDate(value: unknown): Date | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  const date = value instanceof Date ? new Date(value.getTime()) : new Date(value as string | number);
  return isNaN(date.getTime()) ? null : date;
}
