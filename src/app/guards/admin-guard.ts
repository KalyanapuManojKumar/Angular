import { CanMatchFn } from '@angular/router';
import { Router } from '@angular/router';
import { Auth } from './auth';
import { inject } from '@angular/core';

export const adminGuard: CanMatchFn = (route, segments) => {
  const authService = inject(Auth);
  const router = inject(Router);

  if (authService.userRole() === 'admin') {
    return true;
  }

  router.navigate(['/guards/login']);
  return false;
};
