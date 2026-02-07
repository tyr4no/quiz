import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, shareReplay } from 'rxjs';

export type User = {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
};

export type UsersListResponse = {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
};

export type SingleUserResponse = {
  data: User;
};

@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://reqres.in/api';

  private readonly pageCache = new Map<number, Observable<UsersListResponse>>();
  private readonly userCache = new Map<number, Observable<User | null>>();

  getUsersPage(page: number): Observable<UsersListResponse> {
    const normalizedPage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
    const cached = this.pageCache.get(normalizedPage);
    if (cached) return cached;

    const request$ = this.http
      .get<UsersListResponse>(`${this.baseUrl}/users`, { params: { page: normalizedPage } })
      .pipe(shareReplay({ bufferSize: 1, refCount: false }));

    this.pageCache.set(normalizedPage, request$);
    return request$;
  }

  getUserById(id: number): Observable<User | null> {
    const normalizedId = Number.isFinite(id) && id > 0 ? Math.floor(id) : 0;
    if (!normalizedId) return of(null);

    const cached = this.userCache.get(normalizedId);
    if (cached) return cached;

    const request$ = this.http
      .get<SingleUserResponse>(`${this.baseUrl}/users/${normalizedId}`)
      .pipe(
        map((response) => response.data),
        catchError(() => of(null)),
        shareReplay({ bufferSize: 1, refCount: false }),
      );

    this.userCache.set(normalizedId, request$);
    return request$;
  }
}
