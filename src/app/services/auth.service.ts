import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://127.0.0.1:8000/users';  // FastAPI backend
  private tokenKey = 'authToken';
  private userKey = 'loggedInUser';

  constructor(private http: HttpClient) {}

  register(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, user);
  }
  

  login(credentials: { userId: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  getProfile(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${userId}`);
  }

  // ✅ Manage session locally
  setSession(token: string, userId: string): void {
    localStorage.setItem(this.tokenKey, token);
    localStorage.setItem(this.userKey, userId);
    localStorage.setItem("loginTime", new Date().toISOString());
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    localStorage.removeItem("loginTime");
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getLoggedInUserId(): string | null {
    return localStorage.getItem(this.userKey);
  }

  getLoginTime(): string | null {
    return localStorage.getItem("loginTime");
  }
  getAllUsers(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/`);
}
getUserDetails(userId: string): Observable<any> {
  return this.getProfile(userId);
}


}
