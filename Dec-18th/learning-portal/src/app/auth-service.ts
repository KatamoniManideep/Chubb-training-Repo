import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUser = signal<string | null>(null);
  readonly user = this.currentUser.asReadonly();

  login(username: string, password: string): boolean {
    if (username !== 'emilys' || password !== 'emilyspass') {
      return false;
    }

    this.currentUser.set(username);
    return true;
  }

  logout(): void {
    this.currentUser.set(null);
  }
}
