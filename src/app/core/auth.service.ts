import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  username: string | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.username = localStorage.getItem('user');
    }
  }

  login(name: string) {
    this.username = name;
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', name);
    }
  }

  logout() {
    this.username = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
    }
  }

  isLoggedIn() {
    return !!this.username;
  }
}
