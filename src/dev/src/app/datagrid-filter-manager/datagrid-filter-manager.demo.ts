import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { ClrDatagridModule } from '@clr/angular';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';
import {
  ClrCustomView,
  ClrCustomViewsStorage,
  ClrDatagridCustomViewsComponent,
  ClrDatagridFilterManagerComponent,
  ClrDateFilterComponent,
  ClrEnumFilterComponent,
  ClrNumericFilterComponent,
  ClrStringFilterComponent,
  ColumnHiddenStatePersistenceDirective,
  DatagridFieldDirective,
  StatePersistenceKeyDirective,
} from '@porscheinformatik/clr-addons';
import { DemoFlagFilterComponent } from './flag-filter.component';

class InMemoryViewsStorage implements ClrCustomViewsStorage {
  private views: ClrCustomView[] = [];

  async list(): Promise<ClrCustomView[]> {
    return [...this.views];
  }

  async save(view: ClrCustomView): Promise<void> {
    this.views = [...this.views.filter(existing => existing.id !== view.id), view];
  }

  async delete(id: string): Promise<void> {
    this.views = this.views.filter(view => view.id !== id);
  }
}

@Component({
  selector: 'clr-datagrid-filter-manager-demo',
  templateUrl: './datagrid-filter-manager.demo.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    ClrDatagridModule,
    StatePersistenceKeyDirective,
    DatagridFieldDirective,
    ColumnHiddenStatePersistenceDirective,
    ClrDateFilterComponent,
    ClrEnumFilterComponent,
    ClrStringFilterComponent,
    ClrNumericFilterComponent,
    DemoFlagFilterComponent,
    ClrDatagridFilterManagerComponent,
    ClrDatagridCustomViewsComponent,
    AsyncPipe,
    DatePipe,
  ],
})
export class DatagridFilterManagerDemo {
  customViews: ClrCustomView[] = [
    { id: 'standard', name: 'Standard view', state: { pageSize: 20, currentPage: 1, columns: {} } },
  ];

  predefinedViews: ClrCustomView[] = [
    { id: 'standard', name: 'Standard view', state: { pageSize: 10, currentPage: 1, columns: {} } },
    {
      id: 'alpha',
      name: 'Enum Alpha',
      state: {
        pageSize: 5,
        currentPage: 1,
        sortBy: 'numericCol',
        sortReverse: true,
        columns: { enumCol: { filterValue: { value: ['Alpha'] } } },
      },
    },
    {
      id: 'small',
      name: 'Numeric below 10',
      state: { pageSize: 10, currentPage: 1, columns: { numericCol: { filterValue: { low: null, high: 10 } } } },
    },
  ];

  storage = new InMemoryViewsStorage();

  allFiltersData$ = of(
    [...Array(100).keys()].map(i => ({
      stringCol: 'item' + i,
      numericCol: i,
      dateCol: new Date(2026, 0, 1 + i),
      enumCol: ['Alpha', 'Beta', 'Gamma'][i % 3],
      flagCol: i % 2 === 0,
    }))
  ).pipe(delay(1));
}
