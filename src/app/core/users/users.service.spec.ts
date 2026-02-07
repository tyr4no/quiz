import { TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        UsersService,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(UsersService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('caches getUserById responses', () => {
    const sub1: any[] = [];
    const sub2: any[] = [];

    service.getUserById(2).subscribe((u) => sub1.push(u));
    service.getUserById(2).subscribe((u) => sub2.push(u));

    const req = httpMock.expectOne('https://reqres.in/api/users/2');
    req.flush({ data: { id: 2, email: 'a@b.com', first_name: 'A', last_name: 'B', avatar: 'x' } });

    expect(sub1[0]?.id).toBe(2);
    expect(sub2[0]?.id).toBe(2);
  });
});
