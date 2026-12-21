import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ClarityModule, ClrDatagrid, ClrDatagridPagination, ClrDatagridSortOrder } from '@clr/angular';
import { ClrStringFilterComponent } from '../string-filter';
import { DatagridFieldDirective, StatePersistenceKeyDirective } from '../datagrid-state-persistence';
import { ClrDatagridCustomViewsComponent } from './custom-views.component';
import { ClrCustomView, ClrCustomViewsStorage } from './custom-views-storage';

const KEY = 'custom-views-spec';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <clr-datagrid [clrStatePersistenceKey]="{ key: key, serverDriven: true }">
      <clr-dg-action-bar>
        <clr-datagrid-custom-views
          [clrPredefinedViews]="predefined"
          [clrCustomViewsStorage]="storage"
        ></clr-datagrid-custom-views>
      </clr-dg-action-bar>
      <clr-dg-column clrDgField="name" clrDgSortBy="name">
        Name
        <clr-dg-filter>
          <clr-string-filter clrProperty="name"></clr-string-filter>
        </clr-dg-filter>
      </clr-dg-column>
      <clr-dg-column clrDgField="city" clrDgSortBy="city">City</clr-dg-column>
      <clr-dg-footer>
        <clr-dg-pagination #pagination [clrDgPageSize]="10">
          <clr-dg-page-size [clrPageSizeOptions]="[10, 20, 50]"></clr-dg-page-size>
        </clr-dg-pagination>
      </clr-dg-footer>
    </clr-datagrid>
  `,
  imports: [
    ClarityModule,
    ClrStringFilterComponent,
    DatagridFieldDirective,
    StatePersistenceKeyDirective,
    ClrDatagridCustomViewsComponent,
  ],
})
class TestHostComponent {
  key = KEY;
  storage: ClrCustomViewsStorage | undefined;
  predefined: ClrCustomView[] = [
    { id: 'standard', name: 'Standard view', state: { pageSize: 20, currentPage: 1, columns: {} } },
  ];
  @ViewChild(ClrDatagrid) datagrid: ClrDatagrid;
  @ViewChild(ClrDatagridPagination) pagination: ClrDatagridPagination;
  @ViewChild(StatePersistenceKeyDirective) persistence: StatePersistenceKeyDirective;
  @ViewChild(ClrDatagridCustomViewsComponent) views: ClrDatagridCustomViewsComponent;
  @ViewChild(ClrStringFilterComponent) filter: ClrStringFilterComponent<any>;
}

describe('ClrDatagridCustomViewsComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;

  beforeEach(fakeAsync(() => {
    localStorage.clear();
    sessionStorage.clear();
    TestBed.configureTestingModule({ imports: [TestHostComponent] });
    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
  }));

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('uses provided labels and falls back to the defaults for missing ones', () => {
    host.views.textLabels = { buttonLabel: 'Ansichten' };

    expect(host.views.text.buttonLabel).toBe('Ansichten');
    expect(host.views.text.saveLabel).toBe('save');
  });

  it('applies a predefined view (page size) and clears filters not contained in it', fakeAsync(() => {
    host.filter.value = 'abc';
    expect(host.filter.isActive()).toBe(true);

    host.persistence.applySnapshot(host.predefined[0].state);
    tick();

    expect(host.pagination.page.size).toBe(20);
    expect(host.filter.isActive()).toBe(false);
  }));

  it('saves the current state as named view and restores it', fakeAsync(() => {
    host.filter.value = 'abc';
    host.datagrid.columns.last.sortOrder = ClrDatagridSortOrder.DESC;
    host.pagination.page.size = 50;

    host.views.newViewName = 'My view';
    host.views.saveCurrent();
    tick();
    expect(host.views.views.length).toBe(1);
    expect(host.views.views[0].state.pageSize).toBe(50);
    expect(host.views.views[0].state.sortBy).toBe('city');
    expect(host.views.views[0].state.sortReverse).toBe(true);
    expect(host.views.views[0].state.columns['name'].filterValue.value).toBe('abc');

    host.persistence.applySnapshot(host.predefined[0].state);
    tick();
    expect(host.filter.value).toBe('');
    expect(host.datagrid.columns.last.sortOrder).toBe(ClrDatagridSortOrder.UNSORTED);

    host.views.apply(host.views.views[0]);
    tick();
    expect(host.filter.value).toBe('abc');
    expect(host.datagrid.columns.last.sortOrder).toBe(ClrDatagridSortOrder.DESC);
    expect(host.pagination.page.size).toBe(50);
  }));

  it('overwrites a view with the same name and deletes views', fakeAsync(() => {
    host.views.newViewName = 'A';
    host.views.saveCurrent();
    tick();
    host.views.newViewName = 'A';
    host.views.saveCurrent();
    tick();
    expect(host.views.views.length).toBe(1);

    host.views.delete(host.views.views[0]);
    tick();
    expect(host.views.views.length).toBe(0);
  }));

  describe('dialogs', () => {
    const q = (id: string) => document.querySelector(`[data-testid="${id}"]`) as HTMLElement;
    const type = (value: string) => {
      const input = q('custom-views-name') as HTMLInputElement;
      input.value = value;
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };

    function saveViaDialog(name: string) {
      q('custom-views-button').click();
      fixture.detectChanges();
      q('custom-views-save-item').click();
      fixture.detectChanges();
      tick();
      type(name);
      q('custom-views-confirm').click();
      tick();
      fixture.detectChanges();
    }

    function openEdit(testId: string) {
      q('custom-views-button').click();
      fixture.detectChanges();
      q('custom-views-edit').click();
      fixture.detectChanges();
      q(testId).click();
      fixture.detectChanges();
      tick();
    }

    it('saves the current view through the dialog and closes the menu', fakeAsync(() => {
      saveViaDialog('A');
      expect(host.views.views.map(v => v.name)).toEqual(['A']);
      expect(host.views.open).toBe(false);
      expect(host.views.dialog).toBeUndefined();
    }));

    it('renames the active view through the dialog', fakeAsync(() => {
      saveViaDialog('A');
      openEdit('custom-views-rename');
      expect((q('custom-views-name') as HTMLInputElement).value).toBe('A');
      type('B');
      q('custom-views-confirm').click();
      tick();
      expect(host.views.views.map(v => v.name)).toEqual(['B']);
      expect(host.views.activeView.name).toBe('B');
    }));

    it('duplicates the active view', fakeAsync(() => {
      saveViaDialog('A');
      openEdit('custom-views-duplicate');
      expect(host.views.views.map(v => v.name)).toEqual(['A', 'A (copy)']);
      expect(host.views.activeView.name).toBe('A (copy)');
    }));

    it('removes the active view only after confirmation', fakeAsync(() => {
      saveViaDialog('A');
      openEdit('custom-views-remove');
      q('custom-views-cancel').click();
      tick();
      expect(host.views.views.length).toBe(1);

      openEdit('custom-views-remove');
      q('custom-views-confirm').click();
      tick();
      expect(host.views.views.length).toBe(0);
      expect(host.views.activeViewId).toBeUndefined();
    }));

    it('marks a changed view with (*) and offers save instead of edit', fakeAsync(() => {
      q('custom-views-button').click();
      fixture.detectChanges();
      tick();
      fixture.detectChanges();
      q('custom-view-standard').click();
      tick();
      fixture.detectChanges();
      tick();
      fixture.detectChanges();
      expect(host.views.modified).toBe(false);

      saveViaDialog('A');
      expect(host.views.modified).toBe(false);
      expect(q('custom-views-button').textContent).not.toContain('(*)');

      host.filter.value = 'abc';
      tick(500);
      fixture.componentRef.changeDetectorRef.detectChanges();
      tick();
      fixture.componentRef.changeDetectorRef.detectChanges();
      expect(host.views.modified).toBe(true);
      fixture.detectChanges();
      tick();
      fixture.detectChanges();
      expect(q('custom-views-button').textContent).toContain('A (*)');
      q('custom-views-button').click();
      fixture.detectChanges();
      tick();
      fixture.detectChanges();
      expect(q('custom-views-save-item')).toBeTruthy();
      expect(q('custom-views-edit')).toBeFalsy();

      q('custom-views-save-item').click();
      fixture.detectChanges();
      tick();
      fixture.detectChanges();
      tick();
      expect((q('custom-views-name') as HTMLInputElement).value).toBe('A');
      q('custom-views-confirm').click();
      tick();
      fixture.detectChanges();
      tick();
      fixture.detectChanges();
      expect(host.views.views.length).toBe(1);
      expect(host.views.views[0].state.columns['name'].filterValue.value).toBe('abc');
      expect(host.views.modified).toBe(false);
    }));

    it('remembers the active view after a reload', fakeAsync(() => {
      saveViaDialog('A');
      const reloaded = TestBed.createComponent(TestHostComponent);
      reloaded.detectChanges();
      tick();
      expect(reloaded.componentInstance.views.activeView?.name).toBe('A');
    }));
  });

  describe('storage with active view', () => {
    const view: ClrCustomView = {
      id: 'u1',
      name: 'Mine',
      state: {
        pageSize: 50,
        currentPage: 1,
        columns: { name: { filterValue: { property: { prop: 'name' }, value: 'abc' }, hidden: false } },
      },
    };
    let activeId: string | undefined;
    const storage = {
      list: async () => [view],
      save: async () => undefined,
      delete: async () => undefined,
      getActiveViewId: async () => activeId,
      setActiveViewId: jasmineLikeSpy(),
    };

    function jasmineLikeSpy() {
      const fn: any = async (id: string | undefined) => {
        fn.calls.push(id);
      };
      fn.calls = [] as (string | undefined)[];
      return fn;
    }

    function create() {
      const created = TestBed.createComponent(TestHostComponent);
      created.componentInstance.storage = storage;
      created.detectChanges();
      tick();
      created.detectChanges();
      tick();
      return created;
    }

    beforeEach(() => {
      storage.setActiveViewId.calls.length = 0;
    });

    it('restores the active view and its state when the local storage was cleared', fakeAsync(() => {
      activeId = 'u1';
      const created = create();
      expect(created.componentInstance.views.activeView?.name).toBe('Mine');
      expect(created.componentInstance.pagination.page.size).toBe(50);
      expect(created.componentInstance.filter.value).toBe('abc');
      expect(created.componentInstance.views.modified).toBe(false);
      expect(sessionStorage.getItem(KEY)).toContain('abc');
    }));

    it('applies the active view if only the id was remembered but the datagrid state is empty', fakeAsync(() => {
      activeId = 'u1';
      localStorage.setItem(`${KEY}.activeCustomView`, 'u1');
      const created = create();
      expect(created.componentInstance.filter.value).toBe('abc');
      expect(created.componentInstance.pagination.page.size).toBe(50);
    }));

    it('keeps a remembered datagrid state of the active view', fakeAsync(() => {
      activeId = 'u1';
      localStorage.setItem(`${KEY}.activeCustomView`, 'u1');
      localStorage.setItem(KEY, JSON.stringify({ pageSize: 20 }));
      const created = create();
      expect(created.componentInstance.filter.value).toBeFalsy();
      expect(created.componentInstance.pagination.page.size).toBe(20);
    }));

    it('reports the active view to the storage', fakeAsync(() => {
      activeId = undefined;
      const created = create();
      created.componentInstance.views.apply(created.componentInstance.predefined[0]);
      expect(storage.setActiveViewId.calls).toEqual(['standard']);
    }));
  });
});
