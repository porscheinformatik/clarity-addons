import { FormsModule } from '@angular/forms';
import { ClarityModule, ClrDatagrid, ClrDatagridModule, ClrDatagridStateInterface } from '@clr/angular';
import { CommonModule } from '@angular/common';
import { Component, HostListener, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { debounceTime, of, Subject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { AsyncPipe, DatePipe } from '@angular/common';
import {
  StatePersistenceKeyDirective,
  DatagridFieldDirective,
  ColumnHiddenStatePersistenceDirective,
  ClrDateFilterComponent,
  ClrEnumFilterComponent,
  ClrStringFilterComponent,
  ClrNumericFilterComponent,
} from '@porscheinformatik/clr-addons';

interface DatagridType {
  hideableCol: string;
  hideableCol2: string;
  numericCol: number;
  dateCol: Date;
  enumCol: string;
}

@Component({
  selector: 'clr-datagrid-state-persistence-demo',
  templateUrl: './datagrid-state-persistence.demo.html',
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
    CommonModule,
    ClarityModule,
    FormsModule,
    AsyncPipe,
    DatePipe,
  ],
})
export class DatagridStatePersistenceDemo {
  now = new Date();

  data$ = new Subject<DatagridType[]>();
  frontendData$ = of(
    [...Array(100).keys()].map(i => ({
      hideableCol: 'item' + i,
      hideableCol2: 'item' + i,
      numericCol: i,
      dateCol: new Date(),
      enumCol: 'Enum ' + i,
    }))
  ).pipe(delay(1));

  reload$ = new Subject<void>();

  state: ClrDatagridStateInterface;
  total = 0;

  @ViewChild(ClrDatagrid) dataGrid: ClrDatagrid;

  ngOnInit() {
    this.reload$.pipe(debounceTime(400)).subscribe(() => {
      console.log('debounced backend reload triggered', JSON.stringify(this.state));
      this.total = 100;
      this.data$.next(
        [...Array(this.state.page.size).keys()].map(i => ({
          hideableCol: 'item' + i,
          hideableCol2: 'item' + i,
          numericCol: i + (this.state.page.current - 1) * this.state.page.size,
          dateCol: new Date(),
          enumCol: 'Enum ' + i,
        }))
      );
    });
  }

  @HostListener('window:resize')
  onResize() {
    this.dataGrid?.resize();
  }

  refresh(state: ClrDatagridStateInterface) {
    this.state = state;
    this.reload$.next();
    console.log('data refresh needed', JSON.stringify(state));
  }
}
