import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  TemplateRef,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  inject,
  Input,
  OnInit,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ClarityIcons,
  angleIcon,
  ClrDatagrid,
  ClrDatagridColumn,
  ClrDatagridFilter,
  ClrDatagridFilterInterface,
  ClrIcon,
  filterGridIcon,
  trashIcon,
} from '@clr/angular';
import { StatePersistenceKeyDirective } from '../datagrid-state-persistence';
import { ClrFilterWithTemplate } from '../util/filter-with-template';

ClarityIcons.addIcons(angleIcon, filterGridIcon, trashIcon);

export interface ClrFilterManagerEntry {
  field: string;
  /** Template of the filter UI (see ClrFilterWithTemplate); undefined if the filter can only be edited in its popover. */
  template?: TemplateRef<unknown>;
  label: string;
  value: string;
  active: boolean;
  clear: () => void;
  /** Opens the filter popover of the column; undefined if the filter has none. */
  edit?: () => void;
}

/**
 * Button with a popover that lists the filters of the surrounding datagrid and allows to clear them.
 * Place it inside the `clr-datagrid` (e.g. in a `clr-dg-action-bar`).
 */
export interface ClrFilterManagerLabels {
  buttonLabel: string;
  emptyText: string;
  clearAllLabel: string;
  clearLabel: string;
  editLabel: string;
}

const DEFAULT_FILTER_MANAGER_LABELS: ClrFilterManagerLabels = {
  buttonLabel: 'Filters',
  emptyText: 'No filters active',
  clearAllLabel: 'Clear all filters',
  clearLabel: 'Clear filter',
  editLabel: 'Edit',
};

@Component({
  selector: 'clr-datagrid-filter-manager',
  templateUrl: './filter-manager.component.html',
  styleUrls: ['./filter-manager.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClrIcon, NgTemplateOutlet],
})
export class ClrDatagridFilterManagerComponent implements OnInit {
  /** Predefined filters: fields of filters which are listed even if they have no value. Others are listed once set. */
  @Input('clrStickyFilters') stickyFilters: string[] = [];
  /** Overrides the column title of a field. */
  @Input('clrFilterLabels') labels: Record<string, string> = {};
  /** Translated texts, missing entries fall back to the English defaults. */
  @Input('clrFilterManagerLabels') set textLabels(value: Partial<ClrFilterManagerLabels> | null | undefined) {
    this.text = { ...DEFAULT_FILTER_MANAGER_LABELS, ...value };
  }

  text: ClrFilterManagerLabels = DEFAULT_FILTER_MANAGER_LABELS;

  open = false;
  alignLeft = false;

  private readonly datagrid = inject(ClrDatagrid);
  private readonly persistence = inject(StatePersistenceKeyDirective, { optional: true });
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.datagrid.refresh.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.cdr.markForCheck());
  }

  get entries(): ClrFilterManagerEntry[] {
    const columnRefs = this.persistence?.gridColumnRefs?.toArray() ?? [];
    const columns = this.datagrid.columns.toArray();
    const filters: { name: string; filter: unknown; container?: ClrDatagridFilter; column?: ClrDatagridColumn }[] = this
      .persistence
      ? this.persistence.getAllFilters()
      : columns
          .filter(col => col.filter && col.field)
          .map(col => ({ name: col.field, filter: col.filter, column: col }));

    const entries: ClrFilterManagerEntry[] = [];
    filters.forEach(({ name, filter: rawFilter, container, column }) => {
      const filter = rawFilter as any;
      const active = !!filter.isActive?.();
      const columnIndex = column ? columns.indexOf(column) : columns.findIndex(col => col.field === name);
      if (!active && !this.stickyFilters?.includes(name)) {
        return;
      }
      entries.push({
        field: name,
        template: (filter as Partial<ClrFilterWithTemplate>).filterTemplate,
        active,
        label: this.labels?.[name] ?? this.getTitle(columnRefs[columnIndex]) ?? name,
        value: active ? this.formatState(this.getState(filter)) : '',
        clear: () => this.clear(filter),
        edit: container ? () => this.edit(container) : undefined,
      });
    });
    return entries;
  }

  get activeCount(): number {
    return this.entries.filter(entry => entry.active).length;
  }

  private getState(filter: ClrDatagridFilterInterface<unknown, unknown>): Record<string, unknown> | undefined {
    return this.persistence ? this.persistence.getFilterState(filter) : (filter as any).state;
  }

  private clear(filter: ClrDatagridFilterInterface<unknown, unknown>) {
    if (this.persistence) {
      this.persistence.clearFilter(filter);
    } else {
      ((filter as any).clearFilter ?? (filter as any).clearFilters)?.call(filter);
    }
  }

  private edit(container: ClrDatagridFilter) {
    this.open = false;
    // deferred, so the click that triggered this does not close the filter popover right away
    setTimeout(() => (container.open = true));
  }

  clearAll() {
    this.entries.filter(entry => entry.active).forEach(entry => entry.clear());
  }

  toggle() {
    this.open = !this.open;
    this.alignLeft = false;
    if (this.open) {
      // right aligned by default; fall back to left aligned if that would leave the viewport
      setTimeout(() => {
        const popover = this.host.nativeElement.querySelector('.filter-manager-popover');
        if (popover && popover.getBoundingClientRect().left < 0) {
          this.alignLeft = true;
          this.cdr.markForCheck();
        }
      });
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.open) {
      return;
    }
    const path = event.composedPath();
    // the date picker popup is attached outside of this component
    const inDatePicker = path.some(
      node => node instanceof Element && node.tagName.toLowerCase() === 'clr-datepicker-view-manager'
    );
    if (!inDatePicker && !path.includes(this.host.nativeElement)) {
      this.open = false;
    }
  }

  @HostListener('keydown.escape')
  onEscape() {
    this.open = false;
  }

  private getTitle(columnRef: ElementRef<HTMLElement> | undefined): string | undefined {
    const title = columnRef?.nativeElement.querySelector('.datagrid-column-title')?.textContent?.trim();
    return title || undefined;
  }

  private formatState(state: Record<string, unknown> | undefined): string {
    if (!state) {
      return '';
    }
    return Object.entries(state)
      .filter(([key, value]) => key !== 'property' && value !== null && value !== undefined && value !== '')
      .map(([, value]) => this.formatValue(value))
      .filter(text => !!text)
      .join(' – ');
  }

  private formatValue(value: unknown): string {
    if (value instanceof Date) {
      return value.toLocaleDateString();
    }
    if (Array.isArray(value)) {
      return value.map(entry => this.formatValue(entry)).join(', ');
    }
    return String(value);
  }
}
