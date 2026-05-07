import { Injectable } from '@angular/core';

interface LoginPayload {
  email: string;
  password: string;
}

interface SessionUser {
  email: string;
  displayName: string;
}

@Injectable({
  providedIn: 'root'
})
export class MockAuthService {
  private readonly authKey = 'akunting.auth';
  private readonly userKey = 'akunting.user';
  private readonly languageKey = 'akunting.language';

  login(payload: LoginPayload): boolean {
    const email = payload.email.trim();
    const password = payload.password.trim();

    if (!email || !password || !email.includes('@') || password.length < 4) {
      return false;
    }

    const user: SessionUser = {
      email,
      displayName: email.split('@')[0]
    };

    localStorage.setItem(this.authKey, '1');
    localStorage.setItem(this.languageKey, 'en');
    localStorage.setItem(this.userKey, JSON.stringify(user));
    return true;
  }

  logout(): void {
    localStorage.removeItem(this.authKey);
    localStorage.removeItem(this.userKey);
  }

  isAuthenticated(): boolean {
    return localStorage.getItem(this.authKey) === '1';
  }

  getDisplayName(): string {
    const rawUser = localStorage.getItem(this.userKey);
    if (!rawUser) {
      return 'Guest User';
    }

    try {
      const user = JSON.parse(rawUser) as SessionUser;
      return user.displayName || 'Guest User';
    } catch {
      return 'Guest User';
    }
  }
}
