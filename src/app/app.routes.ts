import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'users' },
  {
    path: 'users',
    loadComponent: () => import('./pages/all-users/all-users').then((m) => m.AllUsers),
  },
  {
    path: 'users/:id',
    loadComponent: () => import('./pages/user-details/user-details').then((m) => m.UserDetails),
  },
  { path: '**', redirectTo: 'users' },
];
