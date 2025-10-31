import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private key = 'isAuthenticated';

  isLoggedIn(): boolean {
    return localStorage.getItem(this.key) === 'true';
  }
  login(username: string, password: string): boolean {
    const ok = username === 'Admin' && password === '12345';
    localStorage.setItem(this.key, ok ? 'true' : 'false');
    return ok;
  }
  logout(): void {
    localStorage.setItem(this.key, 'false');
  }
}
