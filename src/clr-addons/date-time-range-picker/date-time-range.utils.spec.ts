import {
  angleFromValue,
  applyTime,
  formatDateTime,
  isRangeValid,
  monthGrid,
  parseDateTime,
  to12h,
  to24h,
  valueFromAngle,
} from './date-time-range.utils';

describe('date-time-range utils', () => {
  it('converts between 12h and 24h', () => {
    expect(to12h(0)).toEqual({ hour: 12, pm: false });
    expect(to12h(12)).toEqual({ hour: 12, pm: true });
    expect(to12h(17)).toEqual({ hour: 5, pm: true });
    expect(to24h(12, false)).toBe(0);
    expect(to24h(12, true)).toBe(12);
    expect(to24h(5, true)).toBe(17);
  });

  it('maps clock angles to values and back', () => {
    expect(valueFromAngle('minutes', 90, false, false)).toBe(15);
    expect(valueFromAngle('minutes', 359, false, false)).toBe(0);
    expect(valueFromAngle('hours', 0, true, false)).toBe(12);
    expect(valueFromAngle('hours', 60, false, false)).toBe(2);
    expect(valueFromAngle('hours', 60, false, true)).toBe(14);
    expect(valueFromAngle('hours', 0, false, true)).toBe(0);
    expect(angleFromValue('minutes', 30)).toBe(180);
    expect(angleFromValue('hours', 15)).toBe(90);
  });

  it('builds a Monday-first month grid', () => {
    const weeks = monthGrid(2026, 11); // Dec 2026 starts on a Tuesday
    expect(weeks[0][0]).toBeNull();
    expect(weeks[0][1]?.getDate()).toBe(1);
    expect(weeks.every(w => w.length === 7)).toBe(true);
    expect(weeks.flat().filter(Boolean).length).toBe(31);
  });

  it('validates ranges', () => {
    const a = new Date(2026, 11, 10, 13, 0);
    const b = new Date(2026, 11, 24, 17, 0);
    expect(isRangeValid({ start: a, end: b })).toBe(true);
    expect(isRangeValid({ start: b, end: a })).toBe(false);
    expect(isRangeValid({ start: a, end: null })).toBe(false);
    expect(isRangeValid({ start: a, end: b }, new Date(2026, 11, 11))).toBe(false);
    expect(isRangeValid({ start: a, end: b }, null, new Date(2026, 11, 20))).toBe(false);
  });

  it('parses formatted date times', () => {
    const d = new Date(2026, 11, 10, 17, 25, 57);
    expect(parseDateTime(formatDateTime(d, 'en-US', true, true), 'en-US', true)).toEqual(d);
    expect(parseDateTime(formatDateTime(d, 'de-AT', false, true), 'de-AT', false)).toEqual(d);
    expect(parseDateTime('31.02.2026 10:00', 'de-AT', false)).toBeNull();
    expect(parseDateTime('garbage', 'de-AT', false)).toBeNull();
  });

  it('rejects ambiguous or out-of-range 12h/24h hours', () => {
    expect(parseDateTime('12/10/2026, 13:00:00 PM', 'en-US', true)).toBeNull();
    expect(parseDateTime('12/10/2026, 10:00:00', 'en-US', true)).toBeNull();
    expect(parseDateTime('10.12.2026 24:00', 'de-AT', false)).toBeNull();
    const d = new Date(2026, 11, 10, 17, 25, 57);
    expect(parseDateTime(formatDateTime(d, 'ar-EG', true, true), 'ar-EG', true)).toEqual(d);
  });

  it('applies time to a date without mutating it', () => {
    const d = new Date(2026, 11, 10);
    const r = applyTime(d, { hours: 13, minutes: 20, seconds: 43 });
    expect(r.getHours()).toBe(13);
    expect(d.getHours()).toBe(0);
  });
});
