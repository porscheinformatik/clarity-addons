import { ClrDatagridStatePersistenceModel } from '../datagrid-state-persistence';

export interface ClrCustomView {
  id: string;
  name: string;
  state: ClrDatagridStatePersistenceModel;
}

/**
 * Persistence of user defined custom views. Implement it to store views e.g. in a database.
 */
export interface ClrCustomViewsStorage {
  list(): Promise<ClrCustomView[]>;
  save(view: ClrCustomView): Promise<void>;
  delete(id: string): Promise<void>;
  /** Optional: the id of the view that was active last, so it can be restored when the browser storage was cleared. */
  getActiveViewId?(): Promise<string | undefined>;
  setActiveViewId?(id: string | undefined): Promise<void>;
}

export class ClrLocalStorageCustomViewsStorage implements ClrCustomViewsStorage {
  constructor(private readonly key: string) {}

  async list(): Promise<ClrCustomView[]> {
    return this.read();
  }

  async save(view: ClrCustomView): Promise<void> {
    const views = this.read();
    const index = views.findIndex(existing => existing.id === view.id);
    if (index >= 0) {
      views[index] = view;
    } else {
      views.push(view);
    }
    this.write(views);
  }

  async delete(id: string): Promise<void> {
    this.write(this.read().filter(view => view.id !== id));
  }

  private read(): ClrCustomView[] {
    try {
      return JSON.parse(localStorage.getItem(this.key)) ?? [];
    } catch {
      return [];
    }
  }

  private write(views: ClrCustomView[]) {
    localStorage.setItem(this.key, JSON.stringify(views));
  }
}
