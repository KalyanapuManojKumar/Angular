import { Component } from '@angular/core';
import { UserCard } from '../user-card/user-card';
import { CommonModule } from '@angular/common';
import { Heighlight } from '../heighlight';

@Component({
  selector: 'app-directives-demo',
  imports: [UserCard, CommonModule, Heighlight],
  templateUrl: './directives-demo.html',
  styleUrl: './directives-demo.css',
})
export class DirectivesDemo {
  // Structural directives
  showUsers = true;

  users = [
    {
      name: 'Manoj Kumar',
      role: 'Angular Developer',
    },
    {
      name: 'John Doe',
      role: 'Full Stack Developer',
    },
    {
      name: 'David',
      role: 'Frontend Developer',
    },
  ];

  toggleUsers(): void {
    this.showUsers = !this.showUsers;
  }

  // Attribute directives
  isActive = true;

  toggleActive(): void {
    this.isActive = !this.isActive;
  }
}
