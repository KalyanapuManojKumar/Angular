import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
  private readonly router = inject(Router);

  readonly users = [
    {
      id: 1,
      name: 'John Doe',
    },
    {
      id: 2,
      name: 'David Smith',
    },
    {
      id: 3,
      name: 'Robert Brown',
    },
  ];

  viewUser(id: number): void {
    this.router.navigate(['/resolver/users', id]);
  }
}
