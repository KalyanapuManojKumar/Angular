import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-users-route',
  imports: [],
  templateUrl: './users-route.html',
  styleUrl: './users-route.css',
})
export class UsersRoute {
  constructor(private readonly router: Router) {}

  readonly users: User[] = [
    {
      id: 101,
      name: 'John Doe',
      email: 'john@gmail.com',
    },
    {
      id: 102,
      name: 'David Smith',
      email: 'david@gmail.com',
    },
    {
      id: 103,
      name: 'Robert Brown',
      email: 'robert@gmail.com',
    },
  ];

  viewUser(userId: number): void {
    this.router.navigate(['/routes/users', userId], {
      queryParams: {
        tab: 'profile',
        source: 'users-page',
      },
    });
  }
}
