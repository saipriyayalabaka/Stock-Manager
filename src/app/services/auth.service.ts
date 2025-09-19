import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'authToken';
  private usersKey = 'registeredUsers';

  /**
   * Registers a new user by storing their details in localStorage.
   * Returns true if registration is successful, false if user already exists.
   */
  register(
    userId: string,
    password: string,
    userDetails: { fullName: string; email: string; contact: string; department: string; role: string }
  ): boolean {
    const usersJson = localStorage.getItem(this.usersKey);
    const users: any[] = usersJson ? JSON.parse(usersJson) : [];

    // ✅ check if user already exists
    const exists = users.some(u => u.userId === userId);
    if (exists) {
      return false;
    }

    // ✅ Save user
    users.push({
      userId,
      password, // ⚠️ should hash in real apps
      ...userDetails
    });

    localStorage.setItem(this.usersKey, JSON.stringify(users));
    return true;
  }

  /**
   * Logs in a user if credentials match.
   * Stores authToken, loggedInUser, and loginTime.
   */
  login(userId: string, password: string): boolean {
    const usersJson = localStorage.getItem(this.usersKey);
    const users: any[] = usersJson ? JSON.parse(usersJson) : [];

    // ✅ find matching user
    const user = users.find(u => u.userId === userId && u.password === password);
    if (user) {
      const dummyToken = 'dummy-jwt-token';
      localStorage.setItem(this.tokenKey, dummyToken);

      // ✅ store current userId
      localStorage.setItem('loggedInUser', userId);

      // ✅ store login time
      const loginTime = new Date().toISOString();
      localStorage.setItem('loginTime', loginTime);

      return true;
    }

    return false; // invalid credentials
  }

  /**
   * Get details of a user by userId
   */
  getUserDetails(userId: string) {
    const usersJson = localStorage.getItem(this.usersKey);
    const users: any[] = usersJson ? JSON.parse(usersJson) : [];
    return users.find(u => u.userId === userId) || null;
  }

  /**
   * Logout user
   */
  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('loginTime');
  }

  /**
   * Check if authenticated
   */
  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  /**
   * Get all registered users (without password)
   */
  getAllUsers(): any[] {
    const usersJson = localStorage.getItem(this.usersKey);
    const users = usersJson ? JSON.parse(usersJson) : [];
    return users.map(({ password, ...rest }: any) => rest);
  }
}
