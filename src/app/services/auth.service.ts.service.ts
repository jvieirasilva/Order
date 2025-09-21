import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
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
}
