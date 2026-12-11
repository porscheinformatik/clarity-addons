import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  inject,
  NgZone,
  Input,
  DoCheck,
  OnInit,
  Output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClarityIcons, angleIcon, ClrIcon, ClrModalModule, listIcon } from '@clr/angular';
import { StatePersistenceKeyDirective } from '../datagrid-state-persistence';
import { ClrCustomView, ClrCustomViewsStorage, ClrLocalStorageCustomViewsStorage } from './custom-views-storage';

ClarityIcons.addIcons(angleIcon, listIcon);

export interface ClrCustomViewsLabels {
  buttonLabel: string;
  currentViewLabel: string;
  editLabel: string;
  renameLabel: string;
  duplicateLabel: string;
  removeLabel: string;
  saveLabel: string;
  saveTitle: string;
  saveText: string;
  renameTitle: string;
  renameText: string;
  removeTitle: string;
  removeText: string;
  designationLabel: string;
  cancelLabel: string;
  confirmLabel: string;
}

const DEFAULT_CUSTOM_VIEWS_LABELS: ClrCustomViewsLabels = {
  buttonLabel: 'Views',
  currentViewLabel: 'Current view',
  editLabel: 'edit',
  renameLabel: 'rename',
  duplicateLabel: 'duplicate',
  removeLabel: 'remove',
  saveLabel: 'save',
  saveTitle: 'Current view',
  saveText: 'You can save the current view under a new name or update an existing one.',
  renameTitle: 'Rename view',
  renameText: 'rename to',
  removeTitle: 'Remove view',
  removeText: 'Do you want to remove the current view',
  designationLabel: 'Designation',
  cancelLabel: 'Cancel',
  confirmLabel: 'Save',
};

/**
 * Button with a popover to switch between predefined and user defined views of the surrounding datagrid
 * and to save the current state (filters, sorting, page size, columns) as a named view.
 * Place it inside the `clr-datagrid` that has the `clrStatePersistenceKey` directive.
 */
@Component({
  selector: 'clr-datagrid-custom-views',
  templateUrl: './custom-views.component.html',
  styleUrls: ['./custom-views.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClrIcon, ClrModalModule, FormsModule],
})
export class ClrDatagridCustomViewsComponent implements OnInit, DoCheck {
  /** Read-only views, e.g. a "Standard view". */
  @Input('clrPredefinedViews') predefinedViews: ClrCustomView[] = [];
  /** Defaults to localStorage below the persistence key. */
  @Input('clrCustomViewsStorage') storage: ClrCustomViewsStorage;
  /** Translated texts, missing entries fall back to the English defaults. */
  @Input('clrCustomViewsLabels') set textLabels(value: Partial<ClrCustomViewsLabels> | null | undefined) {
    this.text = { ...DEFAULT_CUSTOM_VIEWS_LABELS, ...value };
  }

  text: ClrCustomViewsLabels = DEFAULT_CUSTOM_VIEWS_LABELS;

  @Output('clrCustomViewApplied') viewApplied = new EventEmitter<ClrCustomView>();

  open = false;
  views: ClrCustomView[] = [];
  /** Remembered per persistence key, so the active view (and its modified state) survives a reload. */
  get activeViewId(): string | undefined {
    return this._activeViewId;
  }
  set activeViewId(id: string | undefined) {
    this._activeViewId = id;
    try {
      if (id) {
        localStorage.setItem(this.activeViewStorageKey, id);
      } else {
        localStorage.removeItem(this.activeViewStorageKey);
      }
    } catch {
      // storage not available, the active view is just not remembered
    }
    this.storage?.setActiveViewId?.(id).catch(() => {
      // the active view is just not remembered
    });
  }
  private _activeViewId: string | undefined;
  newViewName = '';
  editOpen = false;
  submenuRight = false;
  dialog: 'save' | 'rename' | 'remove' | undefined;

  private updateQueued = false;
  private readonly zone = inject(NgZone);
  private readonly persistence = inject(StatePersistenceKeyDirective);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.storage ??= new ClrLocalStorageCustomViewsStorage(`${this.persistence.options.key}.customViews`);
    try {
      this._activeViewId = localStorage.getItem(this.activeViewStorageKey) ?? undefined;
    } catch {
      this._activeViewId = undefined;
    }
    this.reload().then(() => this.restoreActiveView(this._activeViewId));
  }

  /** The storage knows the last active view, e.g. from the database, so it survives a cleared browser storage. */
  private async restoreActiveView(localId: string | undefined) {
    if (!this.storage.getActiveViewId) {
      return;
    }
    try {
      const storedId = await this.storage.getActiveViewId();
      const view = storedId
        ? [...this.predefinedViews, ...this.views].find(existing => existing.id === storedId)
        : undefined;
      if (!view) {
        return;
      }
      if (this.persistedStateIsEmpty()) {
        // the browser storage was cleared, so the datagrid state is gone as well
        this.apply(view);
      } else if (storedId !== localId) {
        this._activeViewId = storedId;
        try {
          localStorage.setItem(this.activeViewStorageKey, storedId);
        } catch {
          // storage not available
        }
      }
      this.cdr.markForCheck();
    } catch {
      // the last active view is just not restored
    }
  }

  /** True if nothing was remembered about the datagrid, e.g. after the browser storage was cleared. */
  private persistedStateIsEmpty(): boolean {
    return [this.persistence.getVolatileDataState(), this.persistence.getLocalStorageState()].every(
      state =>
        !state.pageSize &&
        Object.values(state.columns ?? {}).every(
          column => column.filterValue == null && column.hidden == null && column.width == null && column.order == null
        )
    );
  }

  async reload() {
    this.views = await this.storage.list();
    this.cdr.markForCheck();
  }

  get activeView(): ClrCustomView | undefined {
    return [...this.predefinedViews, ...this.views].find(view => view.id === this.activeViewId);
  }

  /** True if the datagrid state differs from the state of the active view. Refreshed after each change detection. */
  modified = false;

  ngDoCheck() {
    if (!this.updateQueued) {
      this.updateQueued = true;
      // the datagrid changes its state while it is checked itself, so evaluate afterwards to avoid ExpressionChanged errors
      // outside the zone, otherwise every check would trigger the next one
      this.zone.runOutsideAngular(() =>
        Promise.resolve().then(() => {
          this.updateQueued = false;
          this.updateModified();
        })
      );
    }
  }

  isUserView(view: ClrCustomView): boolean {
    return this.views.some(existing => existing.id === view.id);
  }

  toggle() {
    this.open = !this.open;
    this.editOpen = false;
  }

  toggleEdit() {
    this.editOpen = !this.editOpen;
    this.submenuRight = false;
    if (this.editOpen) {
      // flies out to the left by default; use the right side if that would leave the viewport
      setTimeout(() => {
        const submenu = this.host.nativeElement.querySelector('.custom-views-submenu');
        if (submenu && submenu.getBoundingClientRect().left < 0) {
          this.submenuRight = true;
          this.cdr.markForCheck();
        }
      });
    }
  }

  openDialog(kind: 'save' | 'rename' | 'remove') {
    this.dialog = kind;
    this.open = false;
    this.editOpen = false;
    const active = this.activeView;
    this.newViewName = active && (kind === 'rename' || this.isUserView(active)) ? active.name : '';
    setTimeout(() => this.host.nativeElement.querySelector<HTMLInputElement>('.custom-views-dialog-name')?.select());
  }

  closeDialog() {
    this.dialog = undefined;
    this.newViewName = '';
  }

  /** The name is already used by another user view, so renaming to it is not allowed. */
  get renameConflict(): boolean {
    const name = this.newViewName.trim();
    return this.dialog === 'rename' && this.views.some(view => view.name === name && view.id !== this.activeViewId);
  }

  get confirmDisabled(): boolean {
    return this.dialog !== 'remove' && (!this.newViewName.trim() || this.renameConflict);
  }

  async confirmDialog() {
    if (this.confirmDisabled) {
      return;
    }
    switch (this.dialog) {
      case 'save':
        await this.saveCurrent();
        break;
      case 'rename':
        await this.rename();
        break;
      case 'remove':
        if (this.activeView) {
          await this.delete(this.activeView);
        }
        break;
    }
    this.closeDialog();
  }

  async duplicate() {
    const source = this.activeView;
    if (!source) {
      return;
    }
    const copy: ClrCustomView = { id: this.generateId(), name: `${source.name} (copy)`, state: source.state };
    await this.storage.save(copy);
    this.activeViewId = copy.id;
    this.open = false;
    this.editOpen = false;
    await this.reload();
  }

  apply(view: ClrCustomView) {
    this.persistence.applySnapshot(view.state);
    this.activeViewId = view.id;
    this.viewApplied.emit(view);
    this.open = false;
  }

  async saveCurrent() {
    const name = this.newViewName.trim();
    if (!name) {
      return;
    }
    const existing = this.views.find(view => view.name === name);
    const view: ClrCustomView = { id: existing?.id ?? this.generateId(), name, state: this.persistence.getSnapshot() };
    await this.storage.save(view);
    this.activeViewId = view.id;
    await this.reload();
  }

  async rename() {
    const view = this.views.find(existing => existing.id === this.activeViewId);
    const name = this.newViewName.trim();
    if (!view || !name) {
      return;
    }
    await this.storage.save({ ...view, name });
    await this.reload();
  }

  async delete(view: ClrCustomView) {
    await this.storage.delete(view.id);
    if (this.activeViewId === view.id) {
      this.activeViewId = undefined;
    }
    this.editOpen = false;
    await this.reload();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    // composedPath is captured at dispatch, so it still works if the clicked element was removed by its own handler
    if (this.open && !event.composedPath().includes(this.host.nativeElement)) {
      this.open = false;
    }
  }

  @HostListener('keydown.escape')
  onEscape() {
    this.open = false;
  }

  // Only compares what the stored state defines, so partial (predefined) views are not reported as modified.
  private signature(state: ClrCustomView['state'], reference: ClrCustomView['state']): string {
    const columns = Object.entries(state.columns ?? {});
    const refColumns = Object.values(reference.columns ?? {});
    return JSON.stringify({
      pageSize: reference.pageSize ? state.pageSize : undefined,
      sortBy: state.sortBy,
      sortReverse: state.sortBy ? !!state.sortReverse : undefined,
      filters: columns
        .filter(([, col]) => col.filterValue != null)
        .map(([name, col]) => [name, this.normalizeFilterValue(col.filterValue)]),
      hidden: columns.filter(([, col]) => col.hidden === true).map(([name]) => name),
      order: refColumns.some(col => typeof col.order === 'number')
        ? columns
            .filter(([, col]) => typeof col.order === 'number')
            .sort(([, a], [, b]) => a.order - b.order)
            .map(([name]) => name)
        : undefined,
      widths: refColumns.some(col => col.width)
        ? columns.filter(([, col]) => col.width).map(([name, col]) => [name, col.width])
        : undefined,
    });
  }

  // Ignores the property name and empty values, so hand written predefined views match the persisted filter state.
  private normalizeFilterValue(filterValue: Record<string, unknown>): [string, unknown][] {
    return Object.entries(filterValue ?? {})
      .filter(([key, value]) => key !== 'property' && value != null && !(Array.isArray(value) && value.length === 0))
      .sort(([a], [b]) => a.localeCompare(b));
  }

  private updateModified() {
    const view = this.activeView;
    const modified =
      !!view && this.signature(view.state, view.state) !== this.signature(this.persistence.getSnapshot(), view.state);
    if (modified !== this.modified) {
      this.zone.run(() => {
        this.modified = modified;
        this.cdr.markForCheck();
      });
    }
  }

  private get activeViewStorageKey(): string {
    return `${this.persistence.options.key}.activeCustomView`;
  }

  private generateId(): string {
    return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}
