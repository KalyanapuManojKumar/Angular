import { AbstractControl, AsyncValidatorFn } from '@angular/forms';

import { delay, map, of } from 'rxjs';

export function emailExistsValidator(): AsyncValidatorFn {
  return (control: AbstractControl) => {
    return of(control.value).pipe(
      delay(1000),

      map((email) => {
        return email === 'test@gmail.com'
          ? {
              emailExists: true,
            }
          : null;
      }),
    );
  };
}
