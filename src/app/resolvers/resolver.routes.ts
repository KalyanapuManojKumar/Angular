import { Routes } from '@angular/router';
import { resolverResolver } from './resolver-resolver';

export const routes: Routes = [
  {
    path: 'users',

    loadComponent: () => import('./users/users').then((c) => c.Users),
  },

  {
    path: 'users/:id',

    resolve: {
      user: resolverResolver,
    },

    loadComponent: () => import('./user-details/user-details').then((c) => c.UserDetails),
  },

  {
    path: '',
    redirectTo: 'users',
    pathMatch: 'full',
  },
];
