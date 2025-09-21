import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8084/api/auth';

  constructor(private http: HttpClient) {}

  authenticate(credentials: { email: string, password: string }): Observable<HttpResponse<any>> {
    return this.http.post<any>(
      `${this.baseUrl}/authenticate`,
      credentials,
      { observe: 'response' } // 👈 To access headers
    );
  }

  
  isLoggedIn(): boolean {
    // ✅ Adicione também verificação do localStorage
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return false;
    }
    
    const token = localStorage.getItem('token');
    if (!token) return false;
  
    try {
      const decoded: any = jwtDecode(token);
      const exp = decoded.exp * 1000;
      return Date.now() < exp;
    } catch {
      return false;
    }
  }

  setToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
  }

  removeToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
  }

  setUser(user: any): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }

  getToken(): string | null {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return null;
    }
    return localStorage.getItem('token');
  }
  

}
