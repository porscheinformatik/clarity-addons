import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ClrDateTimeRangePickerComponent, DateTimeRange } from '../../../../clr-addons/date-time-range-picker';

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
  control = new FormControl<DateTimeRange | null>(null);
  min = new Date(2026, 0, 1);
  max = new Date(2026, 11, 31, 23, 59, 59);
}
