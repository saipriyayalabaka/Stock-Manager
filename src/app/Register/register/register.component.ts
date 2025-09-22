// auth.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegisterComponent {
  private users: any[] = [];

  constructor() {
    // Load users from localStorage if exist
    const storedUsers = localStorage.getItem('users');
    this.users = storedUsers ? JSON.parse(storedUsers) : [];
  }

  register(user: {
    userId: string;
    password: string;
    fullName: string;
    email: string;
    contact: string;
    department: string;
    role: string;
  }): boolean {
    const exists = this.users.find(u => u.userId === user.userId);
    if (exists) return false;

    this.users.push(user);
    localStorage.setItem('users', JSON.stringify(this.users));
    return true;
  }

  login(userId: string, password: string): boolean {
    const user = this.users.find(u => u.userId === userId && u.password === password);
    if (user) {
      localStorage.setItem('loggedInUserId', userId);
      localStorage.setItem('loginTime', new Date().toISOString());
      return true;
    }
    return false;
  }

  getAllUsers() {
    return this.users;
  }

  getUserDetails(userId: string) {
    return this.users.find(u => u.userId === userId);
  }
}
