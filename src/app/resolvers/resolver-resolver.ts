import { ResolveFn } from '@angular/router';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { catchError, EMPTY } from 'rxjs';
import { ResolverService } from './resolver';
import { inject } from '@angular/core';

export const resolverResolver: ResolveFn<any> = (route: ActivatedRouteSnapshot, state) => {
  const userService = inject(ResolverService);
  const router = inject(Router);

  const id = Number(route.paramMap.get('id'));

  return userService.getUserById(id).pipe(
    catchError(() => {
      router.navigate(['/users']);
      return EMPTY;
    }),
  );
};
