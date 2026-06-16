import { Component, inject } from '@angular/core';
import { HttpService } from '../http-service';
import { catchError, Observable } from 'rxjs';
import { User } from '../user.modal';
import { of } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-http-demo',
  imports: [AsyncPipe],
  templateUrl: './http-demo.html',
  styleUrl: './http-demo.css',
})
export class HttpDemo {
  private readonly userService = inject(HttpService);

  errorMessage = '';

  users: User[] = [];

  users$: Observable<User[]> = this.userService.getUsers().pipe(
    catchError((error) => {
      this.errorMessage = error.message;

      return of([]);
    }),
  );

  createUser(): void {
    this.userService
      .createUser({
        name: 'Manoj Kumar',
        email: 'manoj@gmail.com',
        phone: '9999999999',
      })
      .subscribe({
        next: () => {
          this.users$ = this.userService.getUsers();
          console.log(this.users$);
        },
      });
  }

  updateUser(): void {
    this.userService
      .updateUser(1, {
        name: 'Updated Angular Developer',
      })
      .subscribe();
  }

  patchUser(): void {
    this.userService
      .patchUser(1, {
        phone: '8888888888',
      })
      .subscribe();
  }

  deleteUser(): void {
    this.userService.deleteUser(1).subscribe();
  }
}
