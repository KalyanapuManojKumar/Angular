import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';

import { inject } from '@angular/core';
import { Router } from '@angular/router';

import { catchError, switchMap, throwError } from 'rxjs';

import { AuthService } from './auth-service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const apiRequest = request.clone({
    withCredentials: true,
  });
  console.log('Interceptor Triggered:', request.method, request.url);
  return next(apiRequest).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !request.url.includes('/auth/refresh')) {
        return authService.refreshToken().pipe(
          switchMap(() => {
            return next(
              request.clone({
                withCredentials: true,
              }),
            );
          }),

          catchError(() => {
            router.navigate(['/login']);

            return throwError(() => error);
          }),
        );
      }

      return throwError(() => error);
    }),
  );
};
