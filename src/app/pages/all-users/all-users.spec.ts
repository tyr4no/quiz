import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllUsers } from './all-users';
import { UsersService } from '../../core/users/users.service';
import { of } from 'rxjs';
import { UserSearchService } from '../../core/users/user-search.service';

describe('AllUsers', () => {
  let component: AllUsers;
  let fixture: ComponentFixture<AllUsers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllUsers],
      providers: [
        {
          provide: UsersService,
          useValue: {
            getUsersPage: () =>
              of({
                page: 1,
                per_page: 6,
                total: 12,
                total_pages: 2,
                data: [],
              }),
            getUserById: () => of(null),
          },
        },
        UserSearchService,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AllUsers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
