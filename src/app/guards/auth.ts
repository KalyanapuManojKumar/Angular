import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly isAuthenticated = signal(false);
  readonly isLoggedIn = this.isAuthenticated.asReadonly();
  private readonly role = signal('admin');
  readonly userRole = this.role.asReadonly();

  login(): void {
    this.isAuthenticated.set(true);
  }

  logout(): void {
    this.isAuthenticated.set(false);
  }

  setRole(role: string): void {
    this.role.set(role);
  }
}
