import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { combineLatest, map, switchMap } from 'rxjs';
import { MessageModule } from 'primeng/message';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { UserSearchService } from '../../core/users/user-search.service';
import { User, UsersService } from '../../core/users/users.service';
import { UserCard } from '../components/user-card/user-card';

type AllUsersVm =
  | {
      mode: 'list';
      users: User[];
      page: number;
      rows: number;
      total: number;
    }
  | {
      mode: 'search';
      users: User[];
      searchId: number;
      notFound: boolean;
    };

@Component({
  selector: 'app-all-users',
  imports: [AsyncPipe, MessageModule, PaginatorModule, UserCard],
  templateUrl: './all-users.html',
  styleUrl: './all-users.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AllUsers {
  private readonly usersService = inject(UsersService);
  private readonly userSearch = inject(UserSearchService);

  private readonly page = signal(1);

  readonly vm$ = combineLatest({
    page: toObservable(this.page),
    searchId: toObservable(this.userSearch.searchId),
  }).pipe(
    switchMap(({ page, searchId }) => {
      if (searchId) {
        return this.usersService.getUserById(searchId).pipe(
          map(
            (user) =>
              ({
                mode: 'search',
                users: user ? [user] : [],
                searchId,
                notFound: !user,
              }) satisfies AllUsersVm,
          ),
        );
      }

      return this.usersService.getUsersPage(page).pipe(
        map(
          (response) =>
            ({
              mode: 'list',
              users: response.data,
              page: response.page,
              rows: response.per_page,
              total: response.total,
            }) satisfies AllUsersVm,
        ),
      );
    }),
  );

  onPageChange(event: PaginatorState): void {
    const nextPage = (event.page ?? 0) + 1;
    this.page.set(nextPage);
  }
}
