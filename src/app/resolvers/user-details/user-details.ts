import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { User } from '../user';

@Component({
  selector: 'app-user-details',
  imports: [],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css',
})
export class UserDetails {
  private readonly route = inject(ActivatedRoute);

  user!: User;

  ngOnInit(): void {
    this.user = this.route.snapshot.data['user'];
  }
}
