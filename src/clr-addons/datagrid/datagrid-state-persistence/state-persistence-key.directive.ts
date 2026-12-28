import {
  AfterContentInit,
  ContentChild,
  ContentChildren,
  Directive,
  ElementRef,
  HostListener,
  inject,
  Input,
  isSignal,
  OnDestroy,
  QueryList,
  Signal,
} from '@angular/core';
import {
  ClrDatagrid,
  ClrDatagridColumn,
  DatagridStringFilter,
  ClrDatagridComparatorInterface,
  ClrDatagridFilter,
  ClrDatagridFilterInterface,
  ClrDatagridHideableColumn,
  ClrDatagridPagination,
  ClrDatagridSortOrder,
  ClrDatagridStateInterface,
  DatagridPropertyComparator,
} from '@clr/angular';
import { ClrDatagridStatePersistenceModel } from './datagrid-state-persistence-model.interface';
import { delay, Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';
import { StatePersistenceOptions } from './state-persistence-options.interface';
import { DatagridColumnReorderDirective } from '../column-reorder';

const DATE_TYPE = 'date';

interface FilterValueWithMetadata {
  type: string;
  value: unknown;
}

@Directive({ selector: '[clrStatePersistenceKey]' })
export class StatePersistenceKeyDirective implements AfterContentInit, OnDestroy {
  /**
   * Configuration options for the persistence.
   * 'Key' represents the local storage key under which the persistence state is stored.
   *
   * Optional fields with the 'persist' prefix toggle the persistence of the respective datagrid functionality,
   * the default value is always 'true'.
   */
  @Input('clrStatePersistenceKey')
  options: StatePersistenceOptions;

  @Input('clrUseLocalStoreOnly')
  useLocalStoreOnly = false;

  @Input('clrPaginationDescription')
  paginationDescription = '';

  @ContentChild(ClrDatagridPagination)
  pagination: ClrDatagridPagination;

  @ContentChild(ClrDatagridPagination, { read: ElementRef })
  paginationElem: ElementRef;

  @ContentChildren(ClrDatagridFilter, { descendants: true })
  customFilters: QueryList<ClrDatagridFilter>;

  @ContentChildren(ClrDatagridFilter, { descendants: true, read: ElementRef })
  customFilterRefs: QueryList<ElementRef<HTMLElement>>;

  /** Clarity's `clr-dg-string-filter` with a custom filter function. */
  @ContentChildren(DatagridStringFilter, { descendants: true })
  clarityStringFilters: QueryList<DatagridStringFilter>;

  @ContentChildren(DatagridStringFilter, { descendants: true, read: ElementRef })
  clarityStringFilterRefs: QueryList<ElementRef<HTMLElement>>;

  @ContentChildren(ClrDatagridColumn, { read: ElementRef })
  gridColumnRefs: QueryList<ElementRef>;

  @ContentChildren(ClrDatagridColumn)
  gridColumns: QueryList<ClrDatagridColumn>;

  canShowPaginationDescription = false;
  warnedAboutCustomDescription = false;
  destroy$ = new Subject<void>();

  private readonly datagrid = inject(ClrDatagrid);
  private readonly hideableColumns = new Map<string, ClrDatagridHideableColumn>();
  private readonly reorderDirective = inject(DatagridColumnReorderDirective, { optional: true });

  ngAfterContentInit() {
    if (this.options.serverDriven) {
      this.init();
    } else {
      setTimeout(() => {
        this.init();
      });
    }
  }

  private init() {
    const volatileDataState = this.getVolatileDataState();
    const localStorageState = this.getLocalStorageState();

    this.initFilter(volatileDataState);
    this.initSorting(localStorageState);
    this.initDatagridPersister();

    const columnWidthPersistenceEnabled = this.options.persistColumnWidths ?? false;
    if (columnWidthPersistenceEnabled) {
      this.initColumnWidths(localStorageState);
    }

    const columnOrderPersistenceEnabled = this.options.persistColumnOrder ?? false;
    if (columnOrderPersistenceEnabled && !!this.reorderDirective) {
      this.initColumnOrderPersister();
      this.initColumnOrder(localStorageState);
    }

    const paginationPersistenceEnabled = this.options.persistPagination ?? true;
    if (this.pagination?.page && paginationPersistenceEnabled) {
      this.initPageSizePersister(localStorageState);
      this.initCurrentPage(volatileDataState);
    }
    this.canShowPaginationDescription = true;
  }

  /**
   * With this method filters can be cleared
   * @param key The key for clrStatePersistenceKey
   * @param useLocalStoreOnly The clrUseLocalStoreOnly indicator
   */
  static clearFilters(key: string, useLocalStoreOnly: boolean): void {
    const data = JSON.parse((useLocalStoreOnly ? localStorage : sessionStorage).getItem(key)) || {};
    data.columns = {};
    (useLocalStoreOnly ? localStorage : sessionStorage).setItem(key, JSON.stringify(data));
  }

  private initPageSizePersister(savedState: ClrDatagridStatePersistenceModel) {
    /* persist page size changes in local storage */
    this.pagination.page.sizeChange.pipe(takeUntil(this.destroy$)).subscribe(pageSize => {
      const state = this.getLocalStorageState();
      state.pageSize = pageSize;
      this.saveLocalStorageState(state);
    });

    /* init page size of datagrid if already persisted in local storage */
    if (savedState.pageSize) {
      this.pagination.page.size = savedState.pageSize;
    }
  }

  private initCurrentPage(savedState: ClrDatagridStatePersistenceModel) {
    /* init current page of datagrid if already persisted */
    if (savedState?.currentPage) {
      this.pagination.page.current = savedState.currentPage;
    }
  }

  /**
   * Registers a hideable column, so its hidden state is part of the snapshot.
   */
  registerHideableColumn(field: string, column: ClrDatagridHideableColumn): void {
    this.hideableColumns.set(field, column);
  }

  unregisterHideableColumn(field: string, column: ClrDatagridHideableColumn): void {
    if (this.hideableColumns.get(field) === column) {
      this.hideableColumns.delete(field);
    }
  }

  /**
   * Returns a serializable snapshot of the current datagrid state:
   * filters, sorting, page size, column order, hidden columns and (if enabled) column widths.
   */
  getSnapshot(): ClrDatagridStatePersistenceModel {
    const snapshot: ClrDatagridStatePersistenceModel = {
      pageSize: this.pagination?.page?.size,
      currentPage: 1,
      columns: {},
    };
    const column = (name: string) => (snapshot.columns[name] ||= {});

    const sortedColumn = this.datagrid.columns.find(col => col.sortOrder !== ClrDatagridSortOrder.UNSORTED);
    const sortBy = sortedColumn ? this.getSortProperty(sortedColumn.sortBy) : undefined;
    if (sortBy) {
      snapshot.sortBy = sortBy;
      snapshot.sortReverse = sortedColumn.sortOrder === ClrDatagridSortOrder.DESC;
    }

    this.getAllFilters().forEach(({ name, filter }) => {
      if (filter.isActive()) {
        column(name).filterValue = this.enrichFilterValue(this.getFilterState(filter));
      }
    });

    this.datagrid.columns.forEach(col => {
      if (col.field && this.hideableColumns.has(col.field)) {
        column(col.field).hidden = col.isHidden;
      }
    });

    this.reorderDirective?.columnDefinitions?.forEach(({ name }, index) => (column(name).order = index));

    if (this.options.persistColumnWidths) {
      this.gridColumns?.forEach((col, i) => {
        const width = this.gridColumnRefs.get(i)?.nativeElement?.style?.width;
        if (col.field && width && width !== '0px') {
          column(col.field).width = width;
        }
      });
    }

    return JSON.parse(JSON.stringify(snapshot));
  }

  /**
   * Applies a snapshot (see getSnapshot) to the datagrid. Filters not contained in the snapshot are cleared.
   * The applied state is persisted the same way as manual changes.
   */
  applySnapshot(snapshot: ClrDatagridStatePersistenceModel): void {
    const state: ClrDatagridStatePersistenceModel = JSON.parse(JSON.stringify(snapshot ?? {}));
    const columns = state.columns ?? {};

    this.getAllFilters().forEach(({ name, filter }) => {
      const filterValue = columns[name]?.filterValue;
      if (filterValue == null) {
        this.clearFilter(filter);
      } else {
        this.setFilterValue(filter, filterValue);
      }
    });

    this.datagrid.columns.forEach(col => {
      const sorted = !!state.sortBy && this.getSortProperty(col.sortBy) === state.sortBy;
      col.sortOrder = sorted
        ? state.sortReverse
          ? ClrDatagridSortOrder.DESC
          : ClrDatagridSortOrder.ASC
        : ClrDatagridSortOrder.UNSORTED;
    });

    if (state.pageSize && this.pagination?.page) {
      this.pagination.page.size = state.pageSize;
      this.pagination.page.current = 1;
    }

    this.hideableColumns.forEach((hideable, name) => (hideable.clrDgHidden = columns[name]?.hidden === true));

    if (this.options.persistColumnWidths) {
      this.gridColumns?.forEach((col, i) => {
        const el = this.gridColumnRefs.get(i)?.nativeElement;
        if (el && col.field) {
          el.style.width = columns[col.field]?.width ?? '';
        }
      });
      this.persistColumnWidths();
    }

    if (this.reorderDirective) {
      const order = Object.fromEntries(
        Object.entries(columns)
          .filter(([, value]) => typeof value.order === 'number')
          .map(([key, value]) => [key, value.order] as const)
      );
      this.reorderDirective.initializeColumnOrder(order);
      this.persistColumnOrder(
        [...(this.reorderDirective.columnDefinitions ?? [])].sort(
          (a, b) => (order[a.name] ?? Infinity) - (order[b.name] ?? Infinity)
        )
      );
    }
  }

  /**
   * All filters of the datagrid (column filters and custom filters), by the field they belong to.
   */
  getAllFilters(): {
    name: string;
    filter: ClrDatagridFilterInterface<unknown, unknown>;
    container?: ClrDatagridFilter;
    column?: ClrDatagridColumn;
  }[] {
    const result: {
      name: string;
      filter: ClrDatagridFilterInterface<unknown, unknown>;
      container?: ClrDatagridFilter;
      column?: ClrDatagridColumn;
    }[] = [];
    this.datagrid.columns.forEach((col, index) => {
      if (!col.filter) {
        return;
      }
      // columns with a plain Clarity custom filter have neither a field nor a filter property
      const name = col.field || this.getFilterPropertyName(col.filter) || `column-${index}`;
      result.push({ name, filter: col.filter, column: col });
    });
    this.customFilters?.forEach((custom, index) => {
      const name = custom.filter ? this.getFilterPropertyName(custom.filter) : undefined;
      if (name && !result.some(entry => entry.name === name)) {
        result.push({
          name,
          filter: custom.filter,
          container: custom,
          column: this.findColumn(this.customFilterRefs?.get(index)?.nativeElement),
        });
      }
    });
    this.clarityStringFilters?.forEach((stringFilter, index) => {
      const column = this.findColumn(this.clarityStringFilterRefs?.get(index)?.nativeElement);
      const filter = stringFilter.filter;
      if (!filter || result.some(entry => entry.filter === filter)) {
        return;
      }
      const columnIndex = column ? this.datagrid.columns.toArray().indexOf(column) : index;
      result.push({ name: column?.field || `column-${columnIndex}`, filter, column });
    });
    return result;
  }

  /** The column which contains the given element (undefined if it is outside of any). */
  private findColumn(filterEl: HTMLElement | undefined): ClrDatagridColumn | undefined {
    const columnIndex = this.gridColumnRefs?.toArray().findIndex(ref => ref.nativeElement.contains(filterEl)) ?? -1;
    return columnIndex >= 0 ? this.gridColumns.get(columnIndex) : undefined;
  }

  /**
   * Serializable state of a filter. Clarity's wrapper of a custom string filter returns itself as state,
   * which is reduced to its value.
   */
  getFilterState(filter: ClrDatagridFilterInterface<unknown, unknown>): Record<string, unknown> {
    const state = (filter as { state?: unknown }).state;
    if (state && state !== filter) {
      return state as Record<string, unknown>;
    }
    return 'value' in filter ? { value: (filter as unknown as { value: unknown }).value } : {};
  }

  /** Clears a filter, whatever API it offers. */
  clearFilter(filter: ClrDatagridFilterInterface<unknown, unknown>): void {
    const clearable = filter as unknown as { clearFilter?: () => void; clearFilters?: () => void; value?: unknown };
    if (!filter.isActive()) {
      return;
    }
    const clear = clearable.clearFilter ?? clearable.clearFilters;
    if (clear) {
      clear.call(filter);
    } else if ('value' in clearable) {
      clearable.value = '';
    }
  }

  private setFilterValue(filter: ClrDatagridFilterInterface<unknown, unknown>, filterValue: Record<string, unknown>) {
    Object.keys(filterValue)
      .filter(valueKey => valueKey !== 'property')
      .forEach(valueKey => ((filter as any)[valueKey] = this.parseFilterValue(filterValue[valueKey])));
  }

  private initFilter(savedState: ClrDatagridStatePersistenceModel): void {
    const filterPersistenceEnabled = this.options.persistFilters ?? true;
    if (savedState.columns && filterPersistenceEnabled) {
      Object.keys(savedState.columns).forEach(prop => {
        const filter = this.getFilter(prop);
        if (filter) {
          /* if the saved value is empty filter send null */
          const savedFilterValue = savedState.columns[prop].filterValue;
          if (savedFilterValue == null) {
            (filter as any)['value'] = null;
          } else {
            Object.keys(savedFilterValue)
              .filter(valueKey => valueKey !== 'property')
              .forEach(valueKey => ((filter as any)[valueKey] = this.parseFilterValue(savedFilterValue[valueKey])));
          }
        }
      });
    }
  }

  private initSorting(savedState: ClrDatagridStatePersistenceModel): void {
    const sortPersistenceEnabled = this.options.persistSort ?? true;
    if (savedState.sortBy && sortPersistenceEnabled) {
      this.datagrid.columns.forEach(column => {
        if (this.getSortProperty(column.sortBy) === savedState.sortBy) {
          column.sortOrder = savedState.sortReverse ? ClrDatagridSortOrder.DESC : ClrDatagridSortOrder.ASC;
        } else {
          column.sortOrder = ClrDatagridSortOrder.UNSORTED;
        }
      });
    }
  }

  private initColumnWidths(savedState: ClrDatagridStatePersistenceModel): void {
    const columnWidthsByField: Record<string, string> | undefined = savedState?.columns
      ? Object.fromEntries(Object.entries(savedState.columns).map(([key, value]) => [key, value.width]))
      : undefined;

    if (this.gridColumns && this.gridColumnRefs && columnWidthsByField !== undefined) {
      for (let i = 0; i < this.gridColumns.length; i++) {
        const col = this.gridColumns.get(i);
        const el = this.gridColumnRefs.get(i)?.nativeElement;

        if ((col?.field && columnWidthsByField[col.field]) || el) {
          el.style.width = columnWidthsByField[col.field];
        }
      }
    }
  }

  private initDatagridPersister() {
    // delay is needed, as onDestroy the filters emit empty values.
    // So delay it to the end of the current cycle, so the directive is also destroyed before it gets the next values
    this.datagrid.refresh.pipe(delay(0), takeUntil(this.destroy$)).subscribe(dgState => {
      this.persistFiltersAndCurrentPage(dgState);
      this.persistSorting(dgState);

      if (this.canShowPaginationDescription) {
        this.updatePaginationDescription();
      }
    });

    this.datagrid.items.change.pipe(takeUntil(this.destroy$)).subscribe(() => this.updatePaginationDescription());
  }

  private initColumnOrderPersister() {
    this.reorderDirective.columnOrderChanged
      .pipe(
        takeUntil(this.destroy$),
        // we skip the first value (init), because it's already coming from the local storage, so no need to save it again
        filter(({ trigger }) => trigger !== 'init')
      )
      .subscribe(({ trigger, columns }) =>
        trigger === 'reset' ? this.resetColumnOrder() : this.persistColumnOrder(columns)
      );
  }

  private initColumnOrder(savedState: ClrDatagridStatePersistenceModel): void {
    if (savedState?.columns) {
      const entries = Object.entries(savedState.columns)
        .filter(([, value]) => typeof value.order === 'number')
        .map(([key, value]) => [key, value.order] as const);
      this.reorderDirective.initializeColumnOrder(Object.fromEntries(entries));
    }
  }

  private persistFiltersAndCurrentPage(dgState: ClrDatagridStateInterface<unknown>): void {
    const filterPersistenceEnabled = this.options.persistFilters ?? true;
    const paginationPersistenceEnabled = this.options.persistPagination ?? true;
    if (!filterPersistenceEnabled && !paginationPersistenceEnabled) {
      return;
    }

    const state = this.getVolatileDataState();
    state.columns = state.columns || {};

    if (paginationPersistenceEnabled) {
      state.currentPage = dgState.page?.current;
    }

    if (filterPersistenceEnabled) {
      Object.keys(state.columns).forEach(prop => (state.columns[prop].filterValue = undefined));
      dgState.filters?.forEach(filter => {
        const property = this.getFilterPropertyName(filter);
        if (property) {
          state.columns[property] = state.columns[property] || {};
          state.columns[property].filterValue = this.enrichFilterValue(filter);
        }
      });
    }

    this.saveVolatileDataState(state);
  }

  private persistSorting(dgState: ClrDatagridStateInterface<unknown>): void {
    const sortPersistenceEnabled = this.options.persistSort ?? true;
    if (sortPersistenceEnabled) {
      const state = this.getLocalStorageState();
      state.sortBy = this.getSortProperty(dgState.sort?.by);
      state.sortReverse = dgState.sort?.reverse;

      this.saveLocalStorageState(state);
    }
  }

  @HostListener('window:beforeunload')
  public persistColumnWidths(): void {
    const columnWidthPersistenceEnabled = this.options?.persistColumnWidths ?? false;
    if (columnWidthPersistenceEnabled) {
      const state = this.getLocalStorageState();
      state.columns = state.columns || {};

      for (let i = 0; i < this.gridColumns.length; i++) {
        const col = this.gridColumns.get(i);
        const el = this.gridColumnRefs.get(i)?.nativeElement;

        if (el?.style?.width && el.style.width !== '0px' && col?.field) {
          state.columns[col.field] ||= {};
          state.columns[col.field].width = el.style.width;
        }
      }

      this.saveLocalStorageState(state);
    }
  }

  private persistColumnOrder(columns: { name: string }[]): void {
    const state = this.getLocalStorageState();
    state.columns = state.columns || {};

    if (this.options.persistColumnOrderTransformer) {
      this.options.persistColumnOrderTransformer(state, columns);
    } else {
      columns.forEach(({ name }, index) => {
        state.columns[name] = state.columns[name] || {};
        state.columns[name].order = index;
      });
    }

    this.saveLocalStorageState(state);
  }

  private resetColumnOrder(): void {
    const state = this.getLocalStorageState();
    state.columns = state.columns || {};

    for (const name in state.columns) {
      state.columns[name].order = undefined;
    }

    this.saveLocalStorageState(state);
  }

  /**
   * Pagination description must be set by this directive,
   * otherwise we can't update datagrid values from localStorage
   * without getting ExpressionChangedAfterItHasBeenCheckedError
   */
  private updatePaginationDescription() {
    if (this.paginationElem && this.pagination) {
      const paginationDescElem = (<HTMLElement>this.paginationElem.nativeElement).getElementsByClassName(
        'pagination-description'
      )?.[0];
      if (paginationDescElem) {
        if (!this.warnedAboutCustomDescription && paginationDescElem.textContent.trim().length !== 0) {
          console.error(
            'When using clrStatePersistenceKey directive, you should not use custom pagination description' +
              ' inside pagination component content, but use [clrPaginationDescription] on clr-datagrid'
          );
        }
        this.warnedAboutCustomDescription = true;
        if (this.paginationDescription) {
          paginationDescElem.textContent = this.paginationDescription
            .replace('{{first}}', (this.pagination.firstItem + 1).toString())
            .replace('{{last}}', (this.pagination.lastItem + 1).toString())
            .replace('{{total}}', this.pagination.totalItems.toString());
        }
      }
    }
  }

  /**
   * Gets the state of volatile data. This can be influenced by clrUseLocalStoreOnly.
   */
  getVolatileDataState(): ClrDatagridStatePersistenceModel {
    return JSON.parse(this.getStorageBasedOnInputFlag().getItem(this.options.key)) || {};
  }

  getLocalStorageState(): ClrDatagridStatePersistenceModel {
    return JSON.parse(localStorage.getItem(this.options.key)) || {};
  }

  /**
   * Save the state of volatile data. This can be influenced by clrUseLocalStoreOnly.
   */
  saveVolatileDataState(state: ClrDatagridStatePersistenceModel): void {
    this.getStorageBasedOnInputFlag().setItem(this.options.key, JSON.stringify(state));
  }

  saveLocalStorageState(state: ClrDatagridStatePersistenceModel): void {
    localStorage.setItem(this.options.key, JSON.stringify(state));
  }

  private getStorageBasedOnInputFlag(): Storage {
    return this.useLocalStoreOnly ? localStorage : sessionStorage;
  }

  /**
   * As a date is serialized as string, but not deserialized as date
   * we need to add some meta information to do that manually later
   */
  private enrichFilterValue(filter: Record<string, unknown>) {
    const result = {} as Record<string, unknown>;

    Object.keys(filter).forEach(
      key =>
        (result[key] =
          filter[key] instanceof Date
            ? ({
                type: DATE_TYPE,
                value: filter[key],
              } as FilterValueWithMetadata)
            : filter[key])
    );

    return result;
  }

  /**
   * Parse filter values with meta information like date, which needs manual deserialization to a date object
   */
  private parseFilterValue(value: unknown): unknown {
    return (value as FilterValueWithMetadata)?.type === DATE_TYPE
      ? new Date((value as FilterValueWithMetadata).value as string)
      : value;
  }

  private getFilter(prop: string): ClrDatagridFilterInterface<unknown, unknown> {
    // get default filter or custom filter
    return (
      this.datagrid.columns.find(col => col.field === prop)?.filter ||
      this.customFilters.find(filter => this.getFilterPropertyName(filter.filter) === prop)?.filter
    );
  }

  private getFilterPropertyName(filter: ClrDatagridFilterInterface<unknown, unknown>): string {
    // for NestedProperty we need to get the original property
    const filterWithProp = filter as unknown as { property: unknown };
    return ((filterWithProp.property as Record<string, unknown>)?.prop ||
      this.resolveSignal(filterWithProp.property)) as string;
  }

  private resolveSignal<T>(value: T | Signal<T>): T {
    return isSignal(value) ? value() : value;
  }

  private getSortProperty(sortBy: ClrDatagridComparatorInterface<unknown> | string): string | undefined {
    if (sortBy) {
      if (typeof sortBy === 'string') {
        return sortBy;
      }
      if (sortBy instanceof DatagridPropertyComparator) {
        return sortBy.prop;
      }
    }
    return undefined;
  }

  ngOnDestroy() {
    this.persistColumnWidths();
    this.destroy$.next();
    this.destroy$.complete();
  }
}
