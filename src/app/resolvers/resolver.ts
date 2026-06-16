import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { User } from './user';

@Injectable({
  providedIn: 'root',
})
export class ResolverService {
  private readonly users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@gmail.com',
      role: 'Admin',
    },
    {
      id: 2,
      name: 'David Smith',
      email: 'david@gmail.com',
      role: 'Manager',
    },
    {
      id: 3,
      name: 'Robert Brown',
      email: 'robert@gmail.com',
      role: 'Developer',
    },
  ];

  getUserById(id: number): Observable<User | undefined> {
    return of(this.users.find((user) => user.id === id)).pipe(delay(1000));
  }
}
