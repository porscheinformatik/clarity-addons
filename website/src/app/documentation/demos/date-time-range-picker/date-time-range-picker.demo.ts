import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClrDateTimeRangeOption, ClrDateTimeRangePickerComponent, DateTimeRange } from '@porscheinformatik/clr-addons';
import { ClarityDocComponent } from '../clarity-doc';
import { DocWrapper } from '../_doc-wrapper/doc-wrapper';
import { CodeSnippet } from '../../../utils/code-snippet';

const VALUE_DEMO = `
interface DateTimeRange {
  start: Date | null;
  end: Date | null;
}
`;

const BASIC_DEMO = `
<clr-date-time-range-picker [(ngModel)]="range" label="Filter arrival time" />
`;

const BASIC_TS_DEMO = `
import { ClrDateTimeRangePickerComponent, DateTimeRange } from '@porscheinformatik/clr-addons';

@Component({
  imports: [ClrDateTimeRangePickerComponent, FormsModule],
  ...
})
export class MyComponent {
  range: DateTimeRange | null = null;
}
`;

const SECONDS_DEMO = `
<clr-date-time-range-picker [(ngModel)]="rangeSeconds" [showSeconds]="true" [hour12]="false" />
`;

const AMPM_DEMO = `
<clr-date-time-range-picker [(ngModel)]="rangeAmPm" [hour12]="true" />
`;

const MIN_MAX_DEMO = `
<clr-date-time-range-picker [(ngModel)]="rangeMinMax" [min]="min" [max]="max" />
`;

const MIN_MAX_TS_DEMO = `
min = new Date(2026, 0, 1);
max = new Date(2026, 11, 31, 23, 59, 59);
`;

const REACTIVE_DEMO = `
<form [formGroup]="form">
  <clr-date-time-range-picker formControlName="period" label="Period" />
</form>
`;

const REACTIVE_TS_DEMO = `
form = new FormGroup({
  period: new FormControl<DateTimeRange | null>(null, Validators.required),
});
`;

const PRESETS_DEMO = `
<clr-date-time-range-picker [(ngModel)]="rangePresets" [rangeOptions]="rangeOptions" />
`;

const PRESETS_TS_DEMO = `
const lastDays = (days: number): [Date, Date] => {
  const now = new Date();
  return [
    new Date(now.getFullYear(), now.getMonth(), now.getDate() - days, 0, 0, 0),
    new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59),
  ];
};

rangeOptions: ClrDateTimeRangeOption[] = [
  { label: 'Today', value: lastDays(0) },
  { label: 'Last 7 days', value: lastDays(6) },
];
`;

const PRESETS_TIME_DEMO = `
<clr-date-time-range-picker [(ngModel)]="rangeShift" [rangeOptions]="shiftOptions" [hour12]="false" />
`;

const PRESETS_TIME_TS_DEMO = `
const todayBetween = (fromHour: number, toHour: number): [Date, Date] => {
  const now = new Date();
  const day = (offset: number, hour: number) =>
    new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, hour, 0, 0);
  return [day(0, fromHour), day(toHour <= fromHour ? 1 : 0, toHour)];
};

shiftOptions: ClrDateTimeRangeOption[] = [
  { label: 'Early shift (06-14)', value: todayBetween(6, 14) },
  { label: 'Late shift (14-22)', value: todayBetween(14, 22) },
  { label: 'Night shift (22-06)', value: todayBetween(22, 6) },
];
`;

const DISABLED_DEMO = `
<clr-date-time-range-picker [formControl]="disabledControl" />
`;

const DISABLED_TS_DEMO = `
disabledControl = new FormControl<DateTimeRange | null>({ value: null, disabled: true });
`;

const PROGRAMMATIC_DEMO = `
<button type="button" class="btn btn-sm" (click)="setLastSevenDays()">Last 7 days</button>
<button type="button" class="btn btn-sm" (click)="clear()">Clear</button>
<clr-date-time-range-picker [(ngModel)]="rangeProgrammatic" />
`;

const PROGRAMMATIC_TS_DEMO = `
setLastSevenDays(): void {
  const end = new Date();
  const start = new Date(end.getTime() - 7 * 24 * 60 * 60 * 1000);
  this.rangeProgrammatic = { start, end };
}

clear(): void {
  this.rangeProgrammatic = null;
}
`;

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
  host: {
    '[class.content-area]': 'true',
    '[class.dox-content-panel]': 'true',
  },
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [DocWrapper, FormsModule, ReactiveFormsModule, ClrDateTimeRangePickerComponent, CodeSnippet, DatePipe],
})
export class DateTimeRangePickerDemo extends ClarityDocComponent {
  range: DateTimeRange | null = null;
  rangeSeconds: DateTimeRange | null = {
    start: new Date(2026, 11, 10, 13, 20, 43),
    end: new Date(2026, 11, 24, 17, 25, 57),
  };
  rangeAmPm: DateTimeRange | null = {
    start: new Date(2026, 11, 10, 9, 0),
    end: new Date(2026, 11, 10, 17, 30),
  };
  rangeMinMax: DateTimeRange | null = null;
  rangeProgrammatic: DateTimeRange | null = null;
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
  min = new Date(2026, 0, 1);
  max = new Date(2026, 11, 31, 23, 59, 59);
  form = new FormGroup({
    period: new FormControl<DateTimeRange | null>(null, Validators.required),
  });
  disabledControl = new FormControl<DateTimeRange | null>({
    value: { start: new Date(2026, 11, 1, 8, 0), end: new Date(2026, 11, 2, 18, 0) },
    disabled: true,
  });

  valueDemo = VALUE_DEMO;
  basicDemo = BASIC_DEMO;
  basicTsDemo = BASIC_TS_DEMO;
  secondsDemo = SECONDS_DEMO;
  amPmDemo = AMPM_DEMO;
  minMaxDemo = MIN_MAX_DEMO;
  minMaxTsDemo = MIN_MAX_TS_DEMO;
  reactiveDemo = REACTIVE_DEMO;
  reactiveTsDemo = REACTIVE_TS_DEMO;
  presetsDemo = PRESETS_DEMO;
  presetsTsDemo = PRESETS_TS_DEMO;
  presetsTimeDemo = PRESETS_TIME_DEMO;
  presetsTimeTsDemo = PRESETS_TIME_TS_DEMO;
  disabledDemo = DISABLED_DEMO;
  disabledTsDemo = DISABLED_TS_DEMO;
  programmaticDemo = PROGRAMMATIC_DEMO;
  programmaticTsDemo = PROGRAMMATIC_TS_DEMO;

  constructor() {
    super('date-time-range-picker');
  }

  setLastSevenDays(): void {
    const end = new Date();
    const start = new Date(end.getTime() - 7 * 24 * 60 * 60 * 1000);
    this.rangeProgrammatic = { start, end };
  }

  clear(): void {
    this.rangeProgrammatic = null;
  }
}
