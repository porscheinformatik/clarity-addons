import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ClrDateTimeRangeOption, ClrDateTimeRangePickerComponent } from './date-time-range-picker.component';
import { DateTimeRange } from './date-time-range.utils';

@Component({
  template: `<clr-date-time-range-picker [(ngModel)]="range" [showSeconds]="true" [hour12]="false" />`,
  imports: [ClrDateTimeRangePickerComponent, FormsModule],
})
class HostComponent {
  range: DateTimeRange | null = { start: new Date(2026, 11, 10, 13, 20, 43), end: new Date(2026, 11, 24, 17, 25, 57) };
}

@Component({
  template: `<clr-date-time-range-picker
    [(ngModel)]="range"
    [rangeOptions]="options"
    [showSeconds]="true"
    [hour12]="false"
  />`,
  imports: [ClrDateTimeRangePickerComponent, FormsModule],
})
class PresetHostComponent {
  range: DateTimeRange | null = null;
  options: ClrDateTimeRangeOption[] = [
    { label: 'Early', value: [new Date(2026, 5, 1, 8, 15, 0), new Date(2026, 5, 3, 9, 30, 0)] },
    { label: 'Late', value: [new Date(2026, 6, 1, 0, 0, 0), new Date(2026, 6, 2, 23, 59, 59)] },
  ];
}

@Component({
  template: `<clr-date-time-range-picker [formControl]="control" [min]="min" [hour12]="false" />`,
  imports: [ClrDateTimeRangePickerComponent, ReactiveFormsModule],
})
class ReactiveHostComponent {
  min = new Date(2026, 11, 8, 12, 0, 0);
  control = new FormControl<DateTimeRange | null>(null);
}

describe('ClrDateTimeRangePickerComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let el: HTMLElement;

  const q = (id: string) => el.querySelector<HTMLElement>(`[data-testid="${id}"]`)!;
  const click = (id: string) => {
    q(id).click();
    fixture.detectChanges();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  });

  it('shows the model value and opens the popover with staged values', () => {
    expect((q('dtrp-text') as HTMLInputElement).value).toContain('13');
    click('dtrp-toggle');
    expect(q('dtrp-popover')).toBeTruthy();
    expect((q('dtrp-from-hours') as HTMLInputElement).value).toBe('13');
    expect((q('dtrp-to-seconds') as HTMLInputElement).value).toBe('57');
    expect(q('dtrp-summary').textContent).toContain('17');
  });

  it('does not commit changes on cancel', () => {
    const before = fixture.componentInstance.range;
    click('dtrp-toggle');
    const input = q('dtrp-from-hours') as HTMLInputElement;
    input.value = '05';
    input.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    click('dtrp-cancel');
    expect(q('dtrp-popover')).toBeFalsy();
    expect(fixture.componentInstance.range).toBe(before);
  });

  it('commits edited time on apply', () => {
    click('dtrp-toggle');
    const input = q('dtrp-from-hours') as HTMLInputElement;
    input.value = '5';
    input.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    click('dtrp-apply');
    expect(q('dtrp-popover')).toBeFalsy();
    expect(fixture.componentInstance.range!.start!.getHours()).toBe(5);
    expect(fixture.componentInstance.range!.start!.getMinutes()).toBe(20);
  });

  it('disables apply when end is before start', () => {
    click('dtrp-toggle');
    const days = Array.from(el.querySelectorAll<HTMLElement>('[data-testid="dtrp-day"]'));
    days.find(d => d.textContent!.trim() === '20')!.click();
    fixture.detectChanges();
    expect((q('dtrp-apply') as HTMLButtonElement).disabled).toBe(true);
    Array.from(el.querySelectorAll<HTMLElement>('[data-testid="dtrp-day"]'))
      .find(d => d.textContent!.trim() === '22')!
      .click();
    fixture.detectChanges();
    expect((q('dtrp-apply') as HTMLButtonElement).disabled).toBe(false);
  });

  it('shows an apply tooltip while the range is incomplete', () => {
    click('dtrp-toggle');
    const day = (n: string) =>
      Array.from(el.querySelectorAll<HTMLElement>('[data-testid="dtrp-day"]')).find(d => d.textContent!.trim() === n)!;
    day('20').click();
    fixture.detectChanges();
    expect(q('dtrp-apply').parentElement!.getAttribute('title')).toBe(
      'Please select both a start date and an end date.'
    );
    expect(day('20').classList).toContain('is-start-range');
    expect(day('20').classList).not.toContain('is-end-range');
    day('22').click();
    fixture.detectChanges();
    expect(q('dtrp-apply').parentElement!.getAttribute('title')).toBeNull();
  });

  it('keeps Tab inside the dialog', () => {
    click('dtrp-toggle');
    const popover = q('dtrp-popover');
    const tabbables = Array.from(
      popover.querySelectorAll<HTMLElement>('button, input, [tabindex]:not([tabindex="-1"])')
    ).filter(e => !(e as HTMLButtonElement).disabled && e.tabIndex >= 0);
    tabbables[tabbables.length - 1].focus();
    const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    popover.dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(tabbables[0]);
  });

  it('remove resets the time to the day boundary', () => {
    click('dtrp-toggle');
    click('dtrp-from-remove');
    click('dtrp-to-remove');
    expect((q('dtrp-from-hours') as HTMLInputElement).value).toBe('00');
    expect((q('dtrp-to-hours') as HTMLInputElement).value).toBe('23');
    expect((q('dtrp-to-minutes') as HTMLInputElement).value).toBe('59');
  });

  it('advances from hours to minutes to seconds after a clock pick', () => {
    click('dtrp-toggle');
    const face = el.querySelector('[data-testid="dtrp-time-from"] [data-testid="clock-face"]')!;
    const pick = () => {
      face.dispatchEvent(new PointerEvent('pointerdown', { clientX: 0, clientY: 0, bubbles: true }));
      face.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
      fixture.detectChanges();
    };
    const activeOf = () =>
      el.querySelector('[data-testid="dtrp-time-from"] .dtrp-unit.active')!.getAttribute('data-testid');
    pick();
    expect(activeOf()).toBe('dtrp-from-minutes');
    pick();
    expect(activeOf()).toBe('dtrp-from-seconds');
    pick();
    expect(activeOf()).toBe('dtrp-from-seconds');
  });

  it('shows the exact minute in the knob and hides covered labels', () => {
    click('dtrp-toggle');
    const input = q('dtrp-from-minutes') as HTMLInputElement;
    input.value = '44';
    input.dispatchEvent(new Event('change'));
    input.focus();
    fixture.detectChanges();
    const timeEl = el.querySelector('[data-testid="dtrp-time-from"]')!;
    expect(timeEl.querySelector('[data-testid="clock-knob-text"]')?.textContent?.trim()).toBe('44');
    const labels = Array.from(timeEl.querySelectorAll('.clock-label')).map(l => l.textContent?.trim());
    expect(labels).not.toContain('45');
    expect(labels).toContain('30');
  });

  it('navigates via month and year selectors', () => {
    // A real user click lets change detection run between the button handler and the document listener.
    el.addEventListener('click', () => fixture.detectChanges());
    click('dtrp-toggle');
    click('dtrp-year-switch');
    expect(q('dtrp-popover')).toBeTruthy();
    expect(q('dtrp-years')).toBeTruthy();
    click('dtrp-prev');
    const years = Array.from(el.querySelectorAll<HTMLElement>('[data-testid="dtrp-years"] button'));
    years.find(y => y.textContent!.trim() === '2010')!.click();
    fixture.detectChanges();
    expect(q('dtrp-months')).toBeTruthy();
    Array.from(el.querySelectorAll<HTMLElement>('[data-testid="dtrp-months"] button'))[2].click();
    fixture.detectChanges();
    expect(q('dtrp-month-switch').textContent!.trim().length).toBeGreaterThan(0);
    expect(q('dtrp-year-switch').textContent!.trim()).toBe('2010');
    expect(el.querySelectorAll('[data-testid="dtrp-day"]').length).toBe(31);
    click('dtrp-today');
    expect(q('dtrp-year-switch').textContent!.trim()).toBe(`${new Date().getFullYear()}`);
  });

  it('keeps the clock out of the tab order', () => {
    click('dtrp-toggle');
    expect(q('clock-face').getAttribute('tabindex')).toBe('-1');
  });

  describe('keyboard', () => {
    const key = (target: HTMLElement, k: string, init: KeyboardEventInit = {}) => {
      target.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...init }));
      fixture.detectChanges();
    };

    it('focuses the selected day on open and moves with arrows, Home/End and PageUp/PageDown', () => {
      click('dtrp-toggle');
      let focused = document.activeElement as HTMLElement;
      expect(focused.textContent!.trim()).toBe('10');
      key(focused, 'ArrowRight');
      expect(document.activeElement!.textContent!.trim()).toBe('11');
      key(document.activeElement as HTMLElement, 'Home');
      expect(document.activeElement!.textContent!.trim()).toBe('7'); // Mon 7 Dec 2026
      key(document.activeElement as HTMLElement, 'End');
      expect(document.activeElement!.textContent!.trim()).toBe('13');
      key(document.activeElement as HTMLElement, 'PageDown');
      expect(q('dtrp-month-switch').textContent).toContain('Jan');
      expect(q('dtrp-year-switch').textContent!.trim()).toBe('2027');
      focused = document.activeElement as HTMLElement;
      expect(focused.textContent!.trim()).toBe('13');
    });

    it('steps time units with arrow up/down and wraps', () => {
      click('dtrp-toggle');
      const seconds = q('dtrp-from-seconds') as HTMLInputElement;
      seconds.value = '59';
      seconds.dispatchEvent(new Event('change'));
      fixture.detectChanges();
      key(seconds, 'ArrowUp');
      expect(seconds.value).toBe('00');
      key(seconds, 'ArrowDown');
      expect(seconds.value).toBe('59');
    });

    it('navigates the month grid with arrows', () => {
      click('dtrp-toggle');
      click('dtrp-month-switch');
      const items = Array.from(el.querySelectorAll<HTMLElement>('[data-testid="dtrp-months"] button'));
      items[0].focus();
      key(items[0], 'ArrowDown');
      expect(document.activeElement).toBe(items[3]);
      key(items[3], 'ArrowRight');
      expect(document.activeElement).toBe(items[4]);
    });

    it('opens with Alt+ArrowDown and applies with Ctrl+Enter', () => {
      key(q('dtrp-text'), 'ArrowDown', { altKey: true });
      expect(q('dtrp-popover')).toBeTruthy();
      key(q('dtrp-from-hours'), 'ArrowUp');
      key(q('dtrp-from-hours'), 'Enter', { ctrlKey: true });
      expect(q('dtrp-popover')).toBeFalsy();
      expect(fixture.componentInstance.range!.start!.getHours()).toBe(14);
    });
  });

  describe('review regressions', () => {
    it('keeps a tabbable day after switching months', () => {
      click('dtrp-toggle');
      click('dtrp-next');
      click('dtrp-next');
      expect(el.querySelectorAll('.day-btn[tabindex="0"]').length).toBe(1);
      click('dtrp-month-switch');
      Array.from(el.querySelectorAll<HTMLElement>('[data-testid="dtrp-months"] button'))[1].click();
      fixture.detectChanges();
      expect(el.querySelectorAll('.day-btn[tabindex="0"]').length).toBe(1);
    });

    it('resets unit text that does not change the model', () => {
      click('dtrp-toggle');
      const hours = q('dtrp-from-hours') as HTMLInputElement;
      hours.value = 'abc';
      hours.dispatchEvent(new Event('change'));
      expect(hours.value).toBe('13');
      hours.value = '99';
      hours.dispatchEvent(new Event('change'));
      fixture.detectChanges();
      hours.value = '99';
      hours.dispatchEvent(new Event('change'));
      expect(hours.value).toBe('23');
    });

    it('emits once and prevents the default on Enter in the text field', () => {
      const text = q('dtrp-text') as HTMLInputElement;
      let emitted = 0;
      const host = fixture.componentInstance;
      let current = host.range;
      Object.defineProperty(host, 'range', {
        get: () => current,
        set: v => {
          emitted++;
          current = v;
        },
      });
      text.value = text.value.replace('13', '14');
      text.dispatchEvent(new Event('change'));
      const enter = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
      text.dispatchEvent(enter);
      fixture.detectChanges();
      expect(enter.defaultPrevented).toBe(true);
      expect(emitted).toBe(1);
    });
  });
});

describe('ClrDateTimeRangePickerComponent validation', () => {
  it('reports min violations and one-sided ranges to the form control', async () => {
    await TestBed.configureTestingModule({ imports: [ReactiveHostComponent] }).compileComponents();
    const fixture = TestBed.createComponent(ReactiveHostComponent);
    fixture.detectChanges();
    const control = fixture.componentInstance.control;
    control.setValue({ start: new Date(2026, 11, 8, 9, 0), end: new Date(2026, 11, 9, 9, 0) });
    expect(control.errors).toEqual({ dateTimeRangeMin: true });
    control.setValue({ start: new Date(2026, 11, 9, 9, 0), end: null });
    expect(control.errors).toEqual({ dateTimeRangeIncomplete: true });
    control.setValue({ start: new Date(2026, 11, 9, 9, 0), end: new Date(2026, 11, 10, 9, 0) });
    expect(control.valid).toBe(true);
  });

  it('stages a preset range with its times and applies it on confirmation', () => {
    const presetFixture = TestBed.createComponent(PresetHostComponent);
    const root: HTMLElement = presetFixture.nativeElement;
    presetFixture.detectChanges();
    root.querySelector<HTMLElement>('[data-testid="dtrp-toggle"]')!.click();
    presetFixture.detectChanges();
    const options = Array.from(root.querySelectorAll<HTMLElement>('.dtrp-option'));
    expect(options.length).toBe(2);
    options[0].click();
    presetFixture.detectChanges();
    expect(presetFixture.componentInstance.range).toBeNull();
    expect(options[0].classList).toContain('active');
    expect((root.querySelector('[data-testid="dtrp-from-hours"]') as HTMLInputElement).value).toBe('08');
    expect((root.querySelector('[data-testid="dtrp-to-minutes"]') as HTMLInputElement).value).toBe('30');
    root.querySelector<HTMLElement>('[data-testid="dtrp-apply"]')!.click();
    presetFixture.detectChanges();
    expect(presetFixture.componentInstance.range!.start).toEqual(new Date(2026, 5, 1, 8, 15, 0));
    expect(presetFixture.componentInstance.range!.end).toEqual(new Date(2026, 5, 3, 9, 30, 0));
  });
});
