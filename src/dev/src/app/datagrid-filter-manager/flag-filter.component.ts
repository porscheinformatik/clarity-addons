import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, TemplateRef, ViewChild } from '@angular/core';
import { ClrFilterWithTemplate } from '@porscheinformatik/clr-addons';
import { ClrDatagridFilter, ClrDatagridFilterInterface } from '@clr/angular';
import { Observable, Subject } from 'rxjs';

/** Custom filter (neither of the addon filters): keeps only items with a given flag value. */
@Component({
  selector: 'demo-flag-filter',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <ng-template #filterContent>
      <label class="clr-select-wrapper flag-select">
        <select class="clr-select" [value]="value" (change)="value = $any($event.target).value" aria-label="Flag">
          <option value="">All</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
      </label>
    </ng-template>
    <ng-container [ngTemplateOutlet]="filterContent"></ng-container>
  `,
  styles: `
    .flag-select,
    .flag-select select {
      width: 169px;
    }
    .flag-select select {
      padding-left: 0.4rem;
    }
  `,
  imports: [NgTemplateOutlet],
})
export class DemoFlagFilterComponent
  implements ClrDatagridFilterInterface<{ [key: string]: any }>, ClrFilterWithTemplate
{
  @ViewChild('filterContent', { static: true }) readonly filterTemplate: TemplateRef<unknown>;

  @Input('clrProperty') property: string;

  private _value = '';
  private readonly _changes = new Subject<void>();

  constructor(filterContainer: ClrDatagridFilter) {
    filterContainer.setFilter(this);
  }

  get value(): string {
    return this._value;
  }

  set value(value: string) {
    value = value ?? '';
    if (value !== this._value) {
      this._value = value;
      this._changes.next();
    }
  }

  get changes(): Observable<void> {
    return this._changes.asObservable();
  }

  get state() {
    return { property: this.property, value: this._value };
  }

  isActive(): boolean {
    return !!this._value;
  }

  accepts(item: { [key: string]: any }): boolean {
    return !this._value || item[this.property] === (this._value === 'yes');
  }

  clearFilter() {
    this.value = '';
  }
}
