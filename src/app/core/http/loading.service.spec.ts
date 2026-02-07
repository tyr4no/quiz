import { LoadingService } from './loading.service';

describe('LoadingService', () => {
  it('increments and decrements pending count', () => {
    const service = new LoadingService();
    expect(service.pendingCount()).toBe(0);
    service.increment();
    service.increment();
    expect(service.pendingCount()).toBe(2);
    service.decrement();
    expect(service.pendingCount()).toBe(1);
    service.decrement();
    service.decrement();
    expect(service.pendingCount()).toBe(0);
  });
});
