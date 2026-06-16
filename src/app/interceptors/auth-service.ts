import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);

  refreshToken() {
    return this.http.post(
      '/api/auth/refresh',
      {},
      {
        withCredentials: true,
      },
    );
  }
}
