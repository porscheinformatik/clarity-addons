import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ClarityModule } from '@clr/angular';
import { ClrStringFilterComponent, CLR_STRING_FILTER_DEBOUNCE_MS } from '../string-filter';
import { ClrNumericFilterComponent } from '../numeric-filter';
import { ClrDateFilterComponent } from '../date-filter';
import { ClrEnumFilterComponent } from '../enum-filter';
import { DatagridFieldDirective, StatePersistenceKeyDirective } from '../datagrid-state-persistence';
import { ClrDatagridFilterManagerComponent } from './filter-manager.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <clr-datagrid [clrStatePersistenceKey]="{ key: 'filter-manager-spec', serverDriven: true }">
      <clr-dg-action-bar>
        <clr-datagrid-filter-manager [clrStickyFilters]="['name', 'age', 'when', 'kind']"></clr-datagrid-filter-manager>
      </clr-dg-action-bar>
      <clr-dg-column clrDgField="name">
        Name
        <clr-dg-filter><clr-string-filter clrProperty="name"></clr-string-filter></clr-dg-filter>
      </clr-dg-column>
      <clr-dg-column clrDgField="age">
        Age
        <clr-dg-filter><clr-numeric-filter clrProperty="age"></clr-numeric-filter></clr-dg-filter>
      </clr-dg-column>
      <clr-dg-column clrDgField="when">
        When
        <clr-dg-filter><clr-date-filter clrProperty="when"></clr-date-filter></clr-dg-filter>
      </clr-dg-column>
      <clr-dg-column clrDgField="kind">
        Kind
        <clr-dg-filter>
          <clr-enum-filter clrProperty="kind" [clrPossibleValues]="['a', 'b']"></clr-enum-filter>
        </clr-dg-filter>
      </clr-dg-column>
      <clr-dg-column>
        Brand
        <clr-dg-string-filter [clrDgStringFilter]="brandFilter"></clr-dg-string-filter>
      </clr-dg-column>
      <clr-dg-column>
        Started
        <clr-dg-filter><clr-string-filter clrProperty="started"></clr-string-filter></clr-dg-filter>
      </clr-dg-column>
      <clr-dg-column clrDgField="city">City</clr-dg-column>
      <clr-dg-column>No field, no filter</clr-dg-column>
    </clr-datagrid>
  `,
  imports: [
    ClarityModule,
    ClrStringFilterComponent,
    ClrNumericFilterComponent,
    ClrDateFilterComponent,
    ClrEnumFilterComponent,
    DatagridFieldDirective,
    StatePersistenceKeyDirective,
    ClrDatagridFilterManagerComponent,
  ],
})
class TestHostComponent {
  brandFilter = { accepts: (item: any, search: string) => item.brand === search };
  @ViewChild(ClrDatagridFilterManagerComponent) manager: ClrDatagridFilterManagerComponent;
  @ViewChild(ClrStringFilterComponent) stringFilter: ClrStringFilterComponent<any>;
  @ViewChild(ClrNumericFilterComponent) numericFilter: ClrNumericFilterComponent<any>;
  @ViewChild(ClrDateFilterComponent) dateFilter: ClrDateFilterComponent<any>;
  @ViewChild(ClrEnumFilterComponent) enumFilter: ClrEnumFilterComponent<any>;
}

describe('ClrDatagridFilterManagerComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let el: HTMLElement;

  beforeEach(fakeAsync(() => {
    localStorage.clear();
    sessionStorage.clear();
    TestBed.configureTestingModule({ imports: [TestHostComponent] });
    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    el = fixture.nativeElement;
    flush();
    tick();
    flush();
  }));

  const inputs = (field: string) =>
    Array.from(q(`filter-manager-entry-${field}`).querySelectorAll<HTMLInputElement>('input'));
  const flush = () => {
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
  };
  const q = (id: string) => el.querySelector<HTMLElement>(`[data-testid="${id}"]`);

  it('shows count of active filters and lists active and sticky filters', fakeAsync(() => {
    expect(q('filter-manager-count')).toBeNull();
    host.stringFilter.value = 'abc';
    flush();

    expect(q('filter-manager-count').textContent.trim()).toBe('1');
    q('filter-manager-button').click();
    flush();

    expect(q('filter-manager-entry-name').textContent).toContain('Name');
    expect(inputs('name')[0].value).toBe('abc');
    expect(q('filter-manager-entry-age')).not.toBeNull();
    expect(q('filter-manager-entry-city')).toBeNull();
  }));

  it('lists filters of columns without field, with title and value', fakeAsync(() => {
    const filters = host.manager['persistence'].getAllFilters();
    (filters.find(f => f.name === 'started').filter as any).value = 'x';
    const brandFilter = filters.find(f => f.name === 'column-4').filter as any;
    brandFilter.value = 'Audi';
    q('filter-manager-button').click();
    flush();

    expect(q('filter-manager-entry-started').querySelector('.filter-manager-label').textContent).toContain('Started');
    expect(q('filter-manager-entry-column-4').textContent).toContain('Brand');
    expect(q('filter-manager-entry-column-4').textContent).toContain('Audi');

    q('filter-manager-clear-column-4').click();
    flush();
    expect(brandFilter.value).toBe('');
  }));

  it('lists only active and predefined filters', fakeAsync(() => {
    host.manager.stickyFilters = ['age'];
    host.stringFilter.value = '';
    q('filter-manager-button').click();
    flush();
    expect(q('filter-manager-entry-name')).toBeNull();
    expect(q('filter-manager-entry-age')).not.toBeNull();

    host.stringFilter.value = 'abc';
    flush();
    expect(q('filter-manager-entry-name')).not.toBeNull();
    expect(q('filter-manager-entry-city')).toBeNull();
  }));

  it('edits string and numeric filters with their own template', fakeAsync(() => {
    q('filter-manager-button').click();
    flush();

    const nameInput = inputs('name')[0];
    nameInput.value = 'abc';
    nameInput.dispatchEvent(new Event('input'));
    tick(CLR_STRING_FILTER_DEBOUNCE_MS);
    flush();
    expect(host.stringFilter.value).toBe('abc');
    expect(host.stringFilter.isActive()).toBe(true);
    expect(q('filter-manager-count').textContent.trim()).toBe('1');

    const low = inputs('age')[0];
    low.value = '5';
    low.dispatchEvent(new Event('input'));
    tick(CLR_STRING_FILTER_DEBOUNCE_MS);
    flush();
    expect(host.numericFilter.value).toEqual([5, null]);
    expect(q('filter-manager-count').textContent.trim()).toBe('2');

    low.value = '';
    low.dispatchEvent(new Event('input'));
    tick(CLR_STRING_FILTER_DEBOUNCE_MS);
    flush();
    expect(host.numericFilter.value).toEqual([null, null]);
  }));

  it('edits date and enum filters with their own template', fakeAsync(() => {
    q('filter-manager-button').click();
    flush();

    expect(inputs('when').length).toBeGreaterThan(0);
    expect(q('filter-manager-clear-when')).not.toBeNull();

    const option = inputs('kind')[1];
    option.click();
    flush();
    expect(getComputedStyle(el.querySelector('[data-testid="enum-filter-option-label-b"]')).display).not.toBe('none');
    expect(host.enumFilter.isActive()).toBe(true);
    expect(host.enumFilter.filteredValues.map(v => v.value)).toEqual(['b']);
  }));

  it('clears a filter with the trash button', fakeAsync(() => {
    host.stringFilter.value = 'abc';
    q('filter-manager-button').click();
    flush();

    q('filter-manager-clear-name').click();
    flush();

    expect(host.stringFilter.isActive()).toBe(false);
    expect((q('filter-manager-clear-name') as HTMLButtonElement).disabled).toBe(true);
  }));

  it('clears all filters with the trash button in the header', fakeAsync(() => {
    host.stringFilter.value = 'abc';
    host.numericFilter.value = [1, 2];
    q('filter-manager-button').click();
    flush();

    q('filter-manager-clear-all').click();
    flush();

    expect(host.stringFilter.isActive()).toBe(false);
    expect(host.numericFilter.isActive()).toBe(false);
    expect((q('filter-manager-clear-all') as HTMLButtonElement).disabled).toBe(true);
  }));

  it('closes on outside click and when clicking the button again', fakeAsync(() => {
    q('filter-manager-button').click();
    flush();
    expect(q('filter-manager-popover')).not.toBeNull();

    document.body.click();
    flush();
    expect(q('filter-manager-popover')).toBeNull();

    q('filter-manager-button').click();
    flush();
    q('filter-manager-button').click();
    flush();
    expect(q('filter-manager-popover')).toBeNull();
  }));
});
