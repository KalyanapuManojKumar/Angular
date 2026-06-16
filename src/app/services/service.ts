import { Injectable } from '@angular/core';

export interface User {
  id: number;
  name: string;
  role: string;
}

@Injectable({
  providedIn: 'root',
})
export class Service {
  private readonly users: User[] = [
    {
      id: 1,
      name: 'Manoj Kumar',
      role: 'Angular Developer',
    },
    {
      id: 2,
      name: 'John Doe',
      role: 'Full Stack Developer',
    },
    {
      id: 3,
      name: 'David',
      role: 'Frontend Developer',
    },
  ];

  getUsers(): User[] {
    return this.users;
  }
}
