import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  readonly pendingCount = signal(0);

  increment(): void {
    this.pendingCount.update((count) => count + 1);
  }

  decrement(): void {
    this.pendingCount.update((count) => Math.max(0, count - 1));
  }
}
