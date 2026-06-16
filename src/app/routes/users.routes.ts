import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'users',
    loadComponent: () => import('./users-route/users-route').then((c) => c.UsersRoute),
  },

  {
    path: 'users/:id',
    loadComponent: () => import('./details-route/details-route').then((c) => c.DetailsRoute),
  },

  {
    path: '',
    redirectTo: 'users',
    pathMatch: 'full',
  },
];
