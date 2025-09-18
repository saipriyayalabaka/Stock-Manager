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
  const usersKey = 'registeredUsers';
  const usersJson = localStorage.getItem(usersKey);
  const users: any[] = usersJson ? JSON.parse(usersJson) : [];

  // Check if user already exists
  const exists = users.some(u => u.userId === userId);
  if (exists) {
    return false;
  }

  // Save user
  users.push({
    userId,
    password,  // ⚠️ should hash in real apps
    ...userDetails
  });

  localStorage.setItem(usersKey, JSON.stringify(users));
  return true;
}


  login(userId: string, password: string): boolean {
    // For now, always succeed with dummy token
    if (userId && password) {
      const dummyToken = 'dummy-jwt-token';
      localStorage.setItem(this.tokenKey, dummyToken);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
 getAllUsers(): any[] {
  const usersJson = localStorage.getItem(this.usersKey);
  const users = usersJson ? JSON.parse(usersJson) : [];
  // Remove password before returning
  return users.map(({ password, ...rest }: any) => rest);
}

}

// existing code

  
