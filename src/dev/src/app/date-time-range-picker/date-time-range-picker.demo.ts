import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  ClrDateTimeRangeOption,
  ClrDateTimeRangePickerComponent,
  DateTimeRange,
} from '../../../../clr-addons/date-time-range-picker';

/** Whole days up to today, from 00:00:00 to 23:59:59. */
const lastDays = (days: number): [Date, Date] => {
  const now = new Date();
  return [
    new Date(now.getFullYear(), now.getMonth(), now.getDate() - days, 0, 0, 0),
    new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59),
  ];
};

/** Today from one time to another; the end moves to the next day when it is before the start. */
const todayBetween = (fromHour: number, toHour: number): [Date, Date] => {
  const now = new Date();
  const day = (offset: number, hour: number) =>
    new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, hour, 0, 0);
  return [day(0, fromHour), day(toHour <= fromHour ? 1 : 0, toHour)];
};

@Component({
  selector: 'clr-date-time-range-picker-demo',
  templateUrl: './date-time-range-picker.demo.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClrDateTimeRangePickerComponent, FormsModule, ReactiveFormsModule, DatePipe],
})
export class DateTimeRangePickerDemo {
  range: DateTimeRange | null = null;
  rangeSeconds: DateTimeRange | null = {
    start: new Date(2026, 11, 10, 13, 20, 43),
    end: new Date(2026, 11, 24, 17, 25, 57),
  };
  rangePresets: DateTimeRange | null = null;
  rangeShift: DateTimeRange | null = null;
  shiftOptions: ClrDateTimeRangeOption[] = [
    { label: 'Early shift (06-14)', value: todayBetween(6, 14) },
    { label: 'Late shift (14-22)', value: todayBetween(14, 22) },
    { label: 'Night shift (22-06)', value: todayBetween(22, 6) },
  ];
  rangeOptions: ClrDateTimeRangeOption[] = [
    { label: 'Today', value: lastDays(0) },
    { label: 'Last 7 days', value: lastDays(6) },
    { label: 'Last 30 days', value: lastDays(29) },
  ];
  control = new FormControl<DateTimeRange | null>(null);
  min = new Date(2026, 0, 1);
  max = new Date(2026, 11, 31, 23, 59, 59);
}
