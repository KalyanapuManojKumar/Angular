import { Routes } from '@angular/router';

import { authGuard } from './auth-guard';
import { unsaveGuard } from './unsave-guard';
import { adminGuard } from './admin-guard';

export const routes: Routes = [
  {
    path: 'login',

    loadComponent: () => import('./login/login').then((c) => c.Login),
  },

  {
    path: 'dashboard',

    canActivate: [authGuard],

    loadComponent: () => import('./dashboard/dashboard').then((c) => c.Dashboard),
  },
  {
    path: 'profile',
    canDeactivate: [unsaveGuard],
    loadComponent: () => import('./profile/profile').then((c) => c.Profile),
  },
  {
    path: 'admin',
    canMatch: [adminGuard],
    loadComponent: () => import('./admin/admin').then((c) => c.Admin),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
];
