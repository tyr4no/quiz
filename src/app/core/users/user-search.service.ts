import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserSearchService {
  readonly searchId = signal<number | null>(null);

  setSearchId(id: number | null): void {
    this.searchId.set(id);
  }
}
