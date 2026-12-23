import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  Inject,
  Input,
  LOCALE_ID,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import {
  AbstractControl,
  ControlValueAccessor,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator,
} from '@angular/forms';
import {
  angleIcon,
  calendarIcon,
  ClarityIcons,
  ClrCommonStringsService,
  ClrIcon,
  eventIcon,
  trashIcon,
} from '@clr/angular';

import { ClrDateTimeClockComponent } from './date-time-clock.component';
import {
  applyTime,
  clamp,
  dayPeriods,
  ClockUnit,
  DateTimeRange,
  formatRange,
  isRangeValid,
  isSameDay,
  localeUsesHour12,
  monthGrid,
  pad,
  parseDateTime,
  RangeError,
  rangeError,
  TimeParts,
  to12h,
  to24h,
  toDate,
} from './date-time-range.utils';

ClarityIcons.addIcons(angleIcon, calendarIcon, eventIcon, trashIcon);

/** A preset range, shown as a quick pick next to the calendar (analogous to Clarity's DateRangeOption). */
export interface ClrDateTimeRangeOption {
  label: string;
  /** Start and end, including the times of day. */
  value: [Date, Date];
}

export type DateTimeSide = 'from' | 'to';
type CalendarView = 'days' | 'months' | 'years';

const YEARS_PER_PAGE = 12;
const MAX_DAY_SEARCH = 400;

const UNITS_WITH_SECONDS: ClockUnit[] = ['hours', 'minutes', 'seconds'];
const UNITS_WITHOUT_SECONDS: ClockUnit[] = ['hours', 'minutes'];

/** Texts of the picker. Override single entries via the `labels` input, e.g. for translations. */
export interface DateTimeRangePickerLabels {
  apply: string;
  cancel: string;
  previous: string;
  next: string;
  today: string;
  fromTime: string;
  toTime: string;
  removeTime: string;
  invalidRange: string;
  applyIncomplete: string;
}

const DEFAULT_LABELS: DateTimeRangePickerLabels = {
  apply: 'Apply',
  cancel: 'Cancel',
  previous: 'Previous',
  next: 'Next',
  today: 'Today',
  fromTime: 'Start time',
  toTime: 'End time',
  removeTime: 'Remove time',
  invalidRange: 'The selected range is not allowed.',
  applyIncomplete: 'Please select both a start date and an end date.',
};

const dayStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const cloneRange = (range: DateTimeRange): DateTimeRange => ({
  start: range.start ? new Date(range.start) : null,
  end: range.end ? new Date(range.end) : null,
});
const sameTime = (a: Date | null, b: Date | null) => (a?.getTime() ?? null) === (b?.getTime() ?? null);

const START_OF_DAY: TimeParts = { hours: 0, minutes: 0, seconds: 0 };
const END_OF_DAY: TimeParts = { hours: 23, minutes: 59, seconds: 59 };

@Component({
  selector: 'clr-date-time-range-picker',
  templateUrl: './date-time-range-picker.component.html',
  styleUrl: './date-time-range-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ClrIcon, ClrDateTimeClockComponent],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: ClrDateTimeRangePickerComponent, multi: true },
    { provide: NG_VALIDATORS, useExisting: ClrDateTimeRangePickerComponent, multi: true },
  ],
})
export class ClrDateTimeRangePickerComponent implements ControlValueAccessor, Validator, OnChanges, OnDestroy {
  @Input() public label = '';

  /** Show and edit seconds. */
  @Input() public showSeconds = false;

  /** Force 12h (AM/PM) or 24h notation. Defaults to the locale's notation. */
  @Input() public hour12: boolean | undefined;

  @Input() public min: Date | null = null;

  @Input() public max: Date | null = null;

  @Input() public placeholder = '';

  /** Preset ranges offered next to the calendar. Selecting one stages it; Apply confirms. */
  @Input() public rangeOptions: ClrDateTimeRangeOption[] = [];

  /** Overrides for the built-in texts. Apply, cancel, previous and next default to Clarity's common strings. */
  @Input() public set labels(value: Partial<DateTimeRangePickerLabels> | null) {
    this.overrides = value ?? {};
    this.texts = { ...this.defaults, ...this.overrides };
  }

  protected texts: DateTimeRangePickerLabels = DEFAULT_LABELS;
  protected dialogLabel = '';
  protected readonly periods: { am: string; pm: string };
  private readonly unitNames: Record<ClockUnit, string>;
  private overrides: Partial<DateTimeRangePickerLabels> = {};
  private defaults: DateTimeRangePickerLabels = DEFAULT_LABELS;

  @ViewChild('textInput') private textInput?: ElementRef<HTMLInputElement>;

  @ViewChild('toggle') private toggle?: ElementRef<HTMLButtonElement>;

  protected open = false;
  protected disabled = false;
  protected invalidText = false;
  protected value: DateTimeRange = { start: null, end: null };
  protected draft: DateTimeRange = { start: null, end: null };
  protected times: Record<DateTimeSide, TimeParts> = { from: { ...START_OF_DAY }, to: { ...END_OF_DAY } };
  protected activeUnit: Record<DateTimeSide, ClockUnit> = { from: 'hours', to: 'hours' };
  protected viewYear = new Date().getFullYear();
  protected viewMonth = new Date().getMonth();
  protected focusedDay: Date | null = null;
  protected view: CalendarView = 'days';
  protected yearPageStart = 0;
  protected readonly monthNames: string[];
  protected readonly sides: DateTimeSide[] = ['from', 'to'];
  protected readonly weekdays: string[];
  protected readonly monthFormatter: Intl.DateTimeFormat;

  private onChange: (value: DateTimeRange | null) => void = () => {};
  private onTouched: () => void = () => {};
  private onValidatorChange: () => void = () => {};
  private gridCache: { key: string; weeks: Array<Array<Date | null>> } | null = null;
  private tabbableCache: { key: string; day: Date | null } | null = null;
  private yearsCache: { start: number; years: number[] } | null = null;
  private readonly outsideClick = (event: Event): void => this.onDocumentClick(event);

  public constructor(
    @Inject(LOCALE_ID) private readonly locale: string,
    @Inject(DOCUMENT) private readonly document: Document,
    commonStrings: ClrCommonStringsService,
    private readonly host: ElementRef<HTMLElement>,
    private readonly cdr: ChangeDetectorRef
  ) {
    // Texts Clarity already knows are taken from its (localizable) common strings.
    const { apply, cancel, previous, next, datepickerDialogLabel } = commonStrings.keys;
    this.dialogLabel = datepickerDialogLabel;
    this.defaults = { ...DEFAULT_LABELS, apply, cancel, previous, next };
    this.texts = { ...this.defaults, ...this.overrides };
    const periods = dayPeriods(locale);
    this.periods = { am: periods.am || 'AM', pm: periods.pm || 'PM' };
    const fields = new Intl.DisplayNames(locale, { type: 'dateTimeField' });
    this.unitNames = {
      hours: fields.of('hour') ?? '',
      minutes: fields.of('minute') ?? '',
      seconds: fields.of('second') ?? '',
    };
    const weekdayFormatter = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
    // 2026-12-07 is a Monday.
    this.weekdays = Array.from({ length: 7 }, (_, i) => weekdayFormatter.format(new Date(2026, 11, 7 + i)));
    this.monthFormatter = new Intl.DateTimeFormat(locale, { month: 'short' });
    this.monthNames = Array.from({ length: 12 }, (_, i) => this.monthFormatter.format(new Date(2026, i, 1)));
  }

  protected get use12h(): boolean {
    return this.hour12 ?? localeUsesHour12(this.locale);
  }

  protected get text(): string {
    return formatRange(this.value, this.locale, this.use12h, this.showSeconds);
  }

  protected get summary(): string {
    return this.draft.start && this.draft.end
      ? formatRange(this.draft, this.locale, this.use12h, this.showSeconds)
      : '';
  }

  protected get applyHint(): string | null {
    return this.draft.start && this.draft.end ? null : this.texts.applyIncomplete;
  }

  protected get canApply(): boolean {
    return isRangeValid(this.draft, this.min, this.max);
  }

  protected get weeks(): Array<Array<Date | null>> {
    const key = `${this.viewYear}-${this.viewMonth}`;
    if (this.gridCache?.key !== key) {
      this.gridCache = { key, weeks: monthGrid(this.viewYear, this.viewMonth) };
    }
    return this.gridCache.weeks;
  }

  protected get units(): ClockUnit[] {
    return this.showSeconds ? UNITS_WITH_SECONDS : UNITS_WITHOUT_SECONDS;
  }

  protected get draftError(): RangeError | null {
    return this.draft.start && this.draft.end ? rangeError(this.draft, this.min, this.max) : null;
  }

  protected get draftErrorText(): string {
    return this.draftError && this.draftError !== 'incomplete' ? this.texts.invalidRange : '';
  }

  public ngOnChanges(changes: SimpleChanges): void {
    if (changes['showSeconds'] && !this.showSeconds) {
      for (const side of this.sides) {
        if (this.activeUnit[side] === 'seconds') {
          this.activeUnit[side] = 'minutes';
        }
      }
    }
    if (changes['min'] || changes['max']) {
      this.onValidatorChange();
    }
  }

  public ngOnDestroy(): void {
    this.document.removeEventListener('click', this.outsideClick);
  }

  public validate(_control: AbstractControl): ValidationErrors | null {
    if (this.invalidText) {
      return { dateTimeRangeParse: true };
    }
    const error = rangeError(this.value, this.min, this.max);
    return error ? { [`dateTimeRange${error[0].toUpperCase()}${error.slice(1)}`]: true } : null;
  }

  public registerOnValidatorChange(fn: () => void): void {
    this.onValidatorChange = fn;
  }

  public writeValue(value: DateTimeRange | null): void {
    this.value = { start: toDate(value?.start), end: toDate(value?.end) };
    this.invalidText = false;
    this.cdr.markForCheck();
  }

  public registerOnChange(fn: (value: DateTimeRange | null) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
    this.cdr.markForCheck();
  }

  protected openPopover(): void {
    if (this.disabled) {
      return;
    }
    this.draft = { ...this.value };
    this.times = {
      from: this.value.start ? this.toParts(this.value.start) : { ...START_OF_DAY },
      to: this.value.end ? this.toParts(this.value.end) : { ...END_OF_DAY },
    };
    const anchor = this.value.start ?? new Date();
    this.viewYear = anchor.getFullYear();
    this.viewMonth = anchor.getMonth();
    this.focusedDay = this.value.start ?? new Date();
    this.view = 'days';
    this.open = true;
    this.document.addEventListener('click', this.outsideClick);
    this.cdr.detectChanges();
    this.focusDay();
  }

  protected selectRangeOption(option: ClrDateTimeRangeOption): void {
    const [start, end] = option.value.map(date => new Date(date.getTime()));
    this.draft = { start, end };
    this.times = { from: this.toParts(start), to: this.toParts(end) };
    this.viewYear = start.getFullYear();
    this.viewMonth = start.getMonth();
    this.focusedDay = start;
    this.clampFocusedDay();
    this.view = 'days';
  }

  protected isOptionActive(option: ClrDateTimeRangeOption): boolean {
    const { start, end } = this.draft;
    const sameSecond = (a: Date, b: Date | null) =>
      !!b && Math.floor(a.getTime() / 1000) === Math.floor(b.getTime() / 1000);
    return sameSecond(option.value[0], start) && sameSecond(option.value[1], end);
  }

  protected togglePopover(): void {
    if (this.open) {
      this.cancel();
    } else {
      this.openPopover();
    }
  }

  protected apply(): void {
    if (!this.canApply) {
      return;
    }
    this.value = cloneRange(this.draft);
    this.invalidText = false;
    this.onChange(cloneRange(this.value));
    this.close();
  }

  protected cancel(): void {
    this.close();
  }

  private close(): void {
    this.open = false;
    this.document.removeEventListener('click', this.outsideClick);
    this.onTouched();
    this.toggle?.nativeElement.focus();
  }

  private onDocumentClick(event: Event): void {
    // composedPath is captured at dispatch; the target may already be removed by a re-render (e.g. month/year views).
    if (this.open && !event.composedPath().includes(this.host.nativeElement)) {
      this.open = false;
      this.document.removeEventListener('click', this.outsideClick);
      this.onTouched();
      this.cdr.markForCheck();
    }
  }

  @HostListener('keydown.escape')
  protected onEscape(): void {
    if (this.open) {
      this.cancel();
    }
  }

  /** Keeps Tab / Shift+Tab inside the dialog: the last control leads back to the first and vice versa. */
  protected onPopoverTab(event: Event): void {
    const popover = event.currentTarget as HTMLElement;
    const tabbables = Array.from(
      popover.querySelectorAll<HTMLElement>('button, input, [tabindex]:not([tabindex="-1"])')
    ).filter(el => !(el as HTMLButtonElement).disabled && el.tabIndex >= 0);
    const first = tabbables[0];
    const last = tabbables[tabbables.length - 1];
    const active = this.document.activeElement;
    if (!first || !last) {
      return;
    }
    if ((event as KeyboardEvent).shiftKey ? active === first : active === last) {
      event.preventDefault();
      ((event as KeyboardEvent).shiftKey ? last : first).focus();
    }
  }

  @HostListener('keydown.control.enter')
  @HostListener('keydown.meta.enter')
  protected onApplyShortcut(): void {
    if (this.open) {
      this.apply();
    }
  }

  protected onTextKeydown(event: KeyboardEvent): void {
    if (event.altKey && event.key === 'ArrowDown') {
      event.preventDefault();
      this.openPopover();
    }
  }

  /** Arrow up/down steps the focused time unit and wraps around. */
  protected onUnitKeydown(event: KeyboardEvent, side: DateTimeSide, unit: ClockUnit): void {
    const delta = event.key === 'ArrowUp' ? 1 : event.key === 'ArrowDown' ? -1 : 0;
    if (!delta) {
      return;
    }
    event.preventDefault();
    if (unit === 'hours' && this.use12h) {
      const hour = to12h(this.times[side].hours).hour;
      this.setUnit(side, 'hours', to24h(((hour - 1 + delta + 12) % 12) + 1, this.isPm(side)));
    } else {
      const size = unit === 'hours' ? 24 : 60;
      this.setUnit(side, unit, (this.times[side][unit] + delta + size) % size);
    }
    (event.target as HTMLInputElement).value = this.unitText(side, unit);
  }

  protected onTextEnter(event: Event, raw: string): void {
    event.preventDefault();
    this.onTextCommit(raw);
    if (this.textInput && !this.invalidText) {
      this.textInput.nativeElement.value = this.text;
    }
  }

  protected onTextCommit(raw: string): void {
    if (!raw.trim()) {
      this.invalidText = false;
      if (this.value.start || this.value.end) {
        this.value = { start: null, end: null };
        this.onChange(null);
      }
      return;
    }
    const parts = raw.split(/\s+[-–]\s+/);
    const start = parts.length === 2 ? parseDateTime(parts[0], this.locale, this.use12h) : null;
    const end = parts.length === 2 ? parseDateTime(parts[1], this.locale, this.use12h) : null;
    const range = { start, end };
    if (!isRangeValid(range, this.min, this.max)) {
      this.invalidText = true;
      this.onValidatorChange();
      return;
    }
    const changed = !sameTime(range.start, this.value.start) || !sameTime(range.end, this.value.end);
    this.invalidText = false;
    this.value = range;
    if (changed) {
      this.onChange(cloneRange(range));
    }
    this.onValidatorChange();
  }

  protected onTextBlur(): void {
    this.onTouched();
    if (this.invalidText && this.textInput) {
      this.textInput.nativeElement.value = this.text;
      this.invalidText = false;
      this.onValidatorChange();
    }
  }

  // Calendar

  protected get years(): number[] {
    if (this.yearsCache?.start !== this.yearPageStart) {
      this.yearsCache = {
        start: this.yearPageStart,
        years: Array.from({ length: YEARS_PER_PAGE }, (_, i) => this.yearPageStart + i),
      };
    }
    return this.yearsCache.years;
  }

  protected get monthTitle(): string {
    return this.monthNames[this.viewMonth];
  }

  /** Previous/next in the current view: month (days), year (months) or page of years (years). */
  protected shift(delta: number): void {
    if (this.view === 'days') {
      const date = new Date(this.viewYear, this.viewMonth + delta, 1);
      this.viewYear = date.getFullYear();
      this.viewMonth = date.getMonth();
      this.clampFocusedDay();
    } else if (this.view === 'months') {
      this.viewYear += delta;
    } else {
      this.yearPageStart += delta * YEARS_PER_PAGE;
    }
  }

  protected showMonths(): void {
    this.view = this.view === 'months' ? 'days' : 'months';
  }

  protected showYears(): void {
    if (this.view === 'years') {
      this.view = 'days';
      return;
    }
    this.yearPageStart = this.viewYear - (this.viewYear % YEARS_PER_PAGE);
    this.view = 'years';
  }

  protected selectMonth(month: number): void {
    this.viewMonth = month;
    this.clampFocusedDay();
    this.view = 'days';
    this.refocus();
  }

  /** Keeps the roving-tabindex day inside the displayed month. */
  private clampFocusedDay(): void {
    const day = this.focusedDay?.getDate() ?? 1;
    const lastDay = new Date(this.viewYear, this.viewMonth + 1, 0).getDate();
    this.focusedDay = new Date(this.viewYear, this.viewMonth, Math.min(day, lastDay));
  }

  /** Day that is reachable with Tab: the focused day, else the nearest enabled day of the displayed month. */
  protected get tabbableDay(): Date | null {
    const key = [
      this.viewYear,
      this.viewMonth,
      this.focusedDay?.getTime(),
      this.min?.getTime(),
      this.max?.getTime(),
    ].join();
    if (this.tabbableCache?.key !== key) {
      this.tabbableCache = { key, day: this.computeTabbableDay() };
    }
    return this.tabbableCache.day;
  }

  private computeTabbableDay(): Date | null {
    const inMonth = (d: Date) => d.getFullYear() === this.viewYear && d.getMonth() === this.viewMonth;
    const focused = this.focusedDay;
    if (focused && inMonth(focused) && !this.isDisabledDay(focused)) {
      return focused;
    }
    const start = focused && inMonth(focused) ? focused : new Date(this.viewYear, this.viewMonth, 1);
    return this.findEnabledDay(start, 1, d => inMonth(d)) ?? this.findEnabledDay(start, -1, d => inMonth(d));
  }

  private findEnabledDay(from: Date, direction: 1 | -1, within: (d: Date) => boolean = () => true): Date | null {
    for (let i = 0; i < MAX_DAY_SEARCH; i++) {
      const candidate = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i * direction);
      if (!within(candidate)) {
        return null;
      }
      if (!this.isDisabledDay(candidate)) {
        return candidate;
      }
    }
    return null;
  }

  /** Moves focus into the newly rendered view (month/year grid item or day). */
  private refocus(): void {
    this.cdr.detectChanges();
    const root = this.host.nativeElement;
    const target =
      this.view === 'days'
        ? root.querySelector<HTMLElement>('.day-btn[tabindex="0"]')
        : (root.querySelector<HTMLElement>('.dtrp-picker-item.is-selected') ??
          root.querySelector<HTMLElement>('.dtrp-picker-item'));
    target?.focus();
  }

  protected selectYear(year: number): void {
    this.viewYear = year;
    this.view = 'months';
    this.refocus();
  }

  protected goToToday(): void {
    const today = new Date();
    this.viewYear = today.getFullYear();
    this.viewMonth = today.getMonth();
    this.focusedDay = today;
    this.view = 'days';
    this.refocus();
  }

  protected selectDay(day: Date): void {
    this.focusedDay = day;
    const { start, end } = this.draft;
    if (!start || end) {
      this.draft = { start: applyTime(day, this.times.from), end: null };
      return;
    }
    if (day < new Date(start.getFullYear(), start.getMonth(), start.getDate())) {
      this.draft = { start: applyTime(day, this.times.from), end: applyTime(start, this.times.to) };
      return;
    }
    this.draft = { start, end: applyTime(day, this.times.to) };
  }

  protected onDayKeydown(event: KeyboardEvent, day: Date): void {
    const y = day.getFullYear();
    const m = day.getMonth();
    const d = day.getDate();
    const weekdayIndex = (day.getDay() + 6) % 7;
    let target: Date;
    let direction: 1 | -1 = 1;
    switch (event.key) {
      case 'ArrowLeft':
        target = new Date(y, m, d - 1);
        direction = -1;
        break;
      case 'ArrowRight':
        target = new Date(y, m, d + 1);
        break;
      case 'ArrowUp':
        target = new Date(y, m, d - 7);
        direction = -1;
        break;
      case 'ArrowDown':
        target = new Date(y, m, d + 7);
        break;
      case 'Home':
        target = new Date(y, m, d - weekdayIndex);
        break;
      case 'End':
        target = new Date(y, m, d + (6 - weekdayIndex));
        direction = -1;
        break;
      case 'PageUp':
      case 'PageDown': {
        const months = (event.key === 'PageUp' ? -1 : 1) * (event.shiftKey ? 12 : 1);
        const lastDay = new Date(y, m + months + 1, 0).getDate();
        target = new Date(y, m + months, Math.min(d, lastDay));
        direction = months < 0 ? -1 : 1;
        break;
      }
      default:
        return;
    }
    event.preventDefault();
    // A disabled day cannot take focus, so move on to the next enabled one in the same direction.
    const next = this.findEnabledDay(target, direction);
    if (!next) {
      return;
    }
    this.focusedDay = next;
    this.viewYear = next.getFullYear();
    this.viewMonth = next.getMonth();
    this.cdr.detectChanges();
    this.focusDay();
  }

  private focusDay(): void {
    this.host.nativeElement.querySelector<HTMLElement>('.day-btn[tabindex="0"]')?.focus();
  }

  /** Arrow navigation in the 3-column month / year grids. */
  protected onPickerKeydown(event: KeyboardEvent): void {
    const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 };
    const items = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('.dtrp-picker .dtrp-picker-item'));
    const index = items.indexOf(event.target as HTMLElement);
    if (index < 0) {
      return;
    }
    let target: number;
    if (event.key === 'Home') {
      target = 0;
    } else if (event.key === 'End') {
      target = items.length - 1;
    } else if (steps[event.key] !== undefined) {
      target = index + steps[event.key];
    } else {
      return;
    }
    event.preventDefault();
    items[Math.max(0, Math.min(items.length - 1, target))].focus();
  }

  protected isStart(day: Date): boolean {
    return isSameDay(day, this.draft.start);
  }

  protected isEnd(day: Date): boolean {
    return isSameDay(day, this.draft.end);
  }

  protected inRange(day: Date): boolean {
    const { start, end } = this.draft;
    if (!start || !end) {
      return false;
    }
    const time = day.getTime();
    return (
      time > new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime() &&
      time < new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime()
    );
  }

  protected isToday(day: Date): boolean {
    return isSameDay(day, new Date());
  }

  protected isFocusable(day: Date): boolean {
    return isSameDay(day, this.tabbableDay);
  }

  protected isDisabledDay(day: Date): boolean {
    const start = dayStart(day);
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate(), 23, 59, 59, 999);
    return (!!this.min && end < this.min) || (!!this.max && start > this.max);
  }

  // Time

  protected hourText(side: DateTimeSide): string {
    const hours = this.times[side].hours;
    return pad(this.use12h ? to12h(hours).hour : hours);
  }

  protected unitText(side: DateTimeSide, unit: ClockUnit): string {
    return unit === 'hours' ? this.hourText(side) : pad(this.times[side][unit]);
  }

  protected unitLabel(side: DateTimeSide, unit: ClockUnit): string {
    return `${side === 'from' ? this.texts.fromTime : this.texts.toTime} ${this.unitNames[unit]}`;
  }

  protected isPm(side: DateTimeSide): boolean {
    return this.times[side].hours >= 12;
  }

  protected clockValue(side: DateTimeSide): number {
    const unit = this.activeUnit[side];
    return this.times[side][unit];
  }

  protected setActive(side: DateTimeSide, unit: ClockUnit): void {
    this.activeUnit[side] = unit;
  }

  protected selectAll(input: HTMLInputElement): void {
    input.select();
  }

  protected onUnitInput(side: DateTimeSide, unit: ClockUnit, input: HTMLInputElement): void {
    const parsed = parseInt(input.value, 10);
    if (!isNaN(parsed)) {
      if (unit === 'hours' && this.use12h) {
        this.setUnit(side, 'hours', to24h(clamp(parsed, 1, 12), this.isPm(side)));
      } else {
        this.setUnit(side, unit, clamp(parsed, 0, unit === 'hours' ? 23 : 59));
      }
    }
    // The [value] binding does not change when the model stays the same, so reset stale text explicitly.
    input.value = this.unitText(side, unit);
  }

  protected onClockChange(side: DateTimeSide, value: number): void {
    const unit = this.activeUnit[side];
    this.setUnit(side, unit, unit === 'hours' && this.use12h ? to24h(value, this.isPm(side)) : value);
  }

  /** After finishing a pick on the clock, continue with the next unit (hours -> minutes -> seconds). */
  protected onClockPicked(side: DateTimeSide): void {
    const next = this.units[this.units.indexOf(this.activeUnit[side]) + 1];
    if (!next) {
      return;
    }
    this.activeUnit[side] = next;
    this.host.nativeElement.querySelector<HTMLElement>(`[data-testid="dtrp-${side}-${next}"]`)?.focus();
  }

  protected togglePeriod(side: DateTimeSide): void {
    const hours = this.times[side].hours;
    this.setUnit(side, 'hours', (hours + 12) % 24);
  }

  protected removeTime(side: DateTimeSide): void {
    this.times[side] = { ...(side === 'from' ? START_OF_DAY : END_OF_DAY) };
    this.activeUnit[side] = 'hours';
    this.syncDraftTimes();
  }

  private setUnit(side: DateTimeSide, unit: ClockUnit, value: number): void {
    this.times[side] = { ...this.times[side], [unit]: value };
    this.syncDraftTimes();
  }

  private syncDraftTimes(): void {
    this.draft = {
      start: this.draft.start ? applyTime(this.draft.start, this.times.from) : null,
      end: this.draft.end ? applyTime(this.draft.end, this.times.to) : null,
    };
  }

  private toParts(date: Date): TimeParts {
    return { hours: date.getHours(), minutes: date.getMinutes(), seconds: date.getSeconds() };
  }
}
