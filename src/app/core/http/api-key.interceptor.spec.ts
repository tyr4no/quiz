import { HttpRequest, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { apiKeyInterceptor } from './api-key.interceptor';

describe('apiKeyInterceptor', () => {
  it('adds x-api-key header for reqres requests', () => {
    const req = new HttpRequest('GET', 'https://reqres.in/api/users?page=2');

    apiKeyInterceptor(req, (nextReq) => {
      expect(nextReq.headers.has('x-api-key')).toBe(true);
      return of(new HttpResponse({ status: 200 }));
    }).subscribe();
  });
});
