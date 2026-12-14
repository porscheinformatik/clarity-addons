import { Component, ElementRef, EventEmitter, Input, Output } from '@angular/core';

import { angleFromValue, ClockUnit, isInnerHour, pad, valueFromAngle } from './date-time-range.utils';

interface ClockLabel {
  text: string;
  value: number;
  x: number;
  y: number;
}

const CENTER = 100;
const OUTER_RADIUS = 80;
const INNER_RADIUS = 52;
const KNOB_COVER_DISTANCE = 24;

/** Analog clock face showing a single unit (hours, minutes or seconds). Mouse only, not focusable. */
@Component({
  selector: 'clr-date-time-clock',
  templateUrl: './date-time-clock.component.html',
})
export class ClrDateTimeClockComponent {
  @Input() public unit: ClockUnit = 'hours';

  /** Value in 24h notation for hours, else the minutes/seconds value. */
  @Input() public value = 0;

  @Input() public hour12 = false;

  @Output() public valueChange = new EventEmitter<number>();

  /** Emitted when a pick (click or drag) is finished. */
  @Output() public picked = new EventEmitter<void>();

  private dragging = false;

  public constructor(private readonly host: ElementRef<HTMLElement>) {}

  protected get labels(): ClockLabel[] {
    if (this.unit !== 'hours') {
      return Array.from({ length: 12 }, (_, i) => this.label(i * 5, i * 30, OUTER_RADIUS, pad(i * 5)));
    }
    const outer = Array.from({ length: 12 }, (_, i) => {
      const value = i === 0 ? 12 : i;
      return this.label(value, i * 30, OUTER_RADIUS, `${value}`);
    });
    if (this.hour12) {
      return outer;
    }
    const inner = Array.from({ length: 12 }, (_, i) => {
      const value = i === 0 ? 0 : i + 12;
      return this.label(value, i * 30, INNER_RADIUS, pad(value));
    });
    return [...outer, ...inner];
  }

  protected get handAngle(): number {
    return angleFromValue(this.unit, this.displayValue);
  }

  protected get handRadius(): number {
    return this.unit === 'hours' && !this.hour12 && isInnerHour(this.value) ? INNER_RADIUS : OUTER_RADIUS;
  }

  protected get handX(): number {
    return CENTER + this.handRadius * Math.sin((this.handAngle * Math.PI) / 180);
  }

  protected get handY(): number {
    return CENTER - this.handRadius * Math.cos((this.handAngle * Math.PI) / 180);
  }

  private get displayValue(): number {
    return this.unit === 'hours' && this.hour12 ? this.value % 12 : this.value;
  }

  /** Minutes/seconds between two labels: the knob shows the exact value itself. */
  protected get knobText(): string | null {
    return this.unit !== 'hours' && this.value % 5 !== 0 ? pad(this.value) : null;
  }

  protected isCovered(label: ClockLabel): boolean {
    return this.knobText !== null && Math.hypot(label.x - this.handX, label.y - this.handY) < KNOB_COVER_DISTANCE;
  }

  protected isSelected(label: ClockLabel): boolean {
    if (this.unit === 'hours') {
      return this.hour12 ? label.value % 12 === this.value % 12 : label.value === this.value;
    }
    return label.value === this.value;
  }

  protected onPointerDown(event: PointerEvent): void {
    this.dragging = true;
    try {
      (event.currentTarget as Element).setPointerCapture(event.pointerId);
    } catch {
      // No active pointer (e.g. synthetic events); dragging outside the face is then not tracked.
    }
    this.pick(event);
  }

  protected onPointerMove(event: PointerEvent): void {
    if (this.dragging) {
      this.pick(event);
    }
  }

  protected onPointerUp(): void {
    if (this.dragging) {
      this.dragging = false;
      this.picked.emit();
    }
  }

  protected onPointerCancel(): void {
    this.dragging = false;
  }

  private pick(event: PointerEvent): void {
    const rect = this.host.nativeElement.querySelector('svg')!.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const angle = (Math.atan2(dx, -dy) * 180) / Math.PI;
    const inner = Math.hypot(dx, dy) < ((INNER_RADIUS + OUTER_RADIUS) / 2 / 200) * rect.width;
    this.valueChange.emit(valueFromAngle(this.unit, angle, this.hour12, inner));
  }

  private label(value: number, angle: number, radius: number, text: string): ClockLabel {
    const rad = (angle * Math.PI) / 180;
    return { text, value, x: CENTER + radius * Math.sin(rad), y: CENTER - radius * Math.cos(rad) };
  }
}
