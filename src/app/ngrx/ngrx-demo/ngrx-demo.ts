import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import * as UserActions from '../store/user.actions';
import { selectUsers, selectLoading, selectError } from '../store/user.selectors';
import { AsyncPipe } from '@angular/common';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ngrx-demo',
  imports: [AsyncPipe, CommonModule],
  templateUrl: './ngrx-demo.html',
  styleUrl: './ngrx-demo.css',
})
export class NgrxDemo {
  private readonly store = inject(Store);
  readonly users$ = this.store.select(selectUsers);
  readonly loading$ = this.store.select(selectLoading);
  readonly error$ = this.store.select(selectError);

  constructor() {
    this.users$.subscribe((users) => {
      console.log('Users from Store:', users);
    });
  }

  loadUsers(): void {
    console.log('Loadusers');
    this.store.dispatch(UserActions.loadUsers());
  }
}
