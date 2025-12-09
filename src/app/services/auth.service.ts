import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from '../models/auth.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = `${environment.apiUrl}/api/Auth`;

  constructor(private http: HttpClient, private router: Router) {
    this.checkStoredAuth();
  }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.baseUrl}/login`, credentials)
      .pipe(
        tap((response) => {
          this.storeAuth(response);
          this.scheduleTokenRefresh(response);
        })
      );
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, data).pipe(
      tap((response) => {
        this.storeAuth(response);
        this.scheduleTokenRefresh(response);
      })
    );
  }

  refreshToken(): Observable<AuthResponse> {
    const refreshToken = localStorage.getItem('refreshToken');

    return this.http
      .post<AuthResponse>(`${this.baseUrl}/refresh`, { token: refreshToken })
      .pipe(
        tap((response) => {
          this.storeAuth(response);
          this.scheduleTokenRefresh(response);
        })
      );
  }

  private storeAuth(response: AuthResponse): void {
    localStorage.setItem('token', response.token);
    localStorage.setItem('refreshToken', response.refreshToken);
    localStorage.setItem('expiresOn', response.expiresOn.toString());
  }

  private scheduleTokenRefresh(response: AuthResponse): void {
    const expiresAt = new Date(response.expiresOn).getTime();
    const now = new Date().getTime();
    const delay = expiresAt - now - 30000; // Refresh helf minute before expiry

    if (delay > 0) {
      setTimeout(() => {
        this.refreshToken().subscribe();
      }, delay);
    }
  }

  private checkStoredAuth(): void {
    const token = localStorage.getItem('token');
    if (token) {
      const expiresOn = localStorage.getItem('expiresOn');
      if (expiresOn && new Date(expiresOn) > new Date()) {
        // Token still valid
        this.scheduleTokenRefresh({
          expiresOn: new Date(expiresOn),
        } as AuthResponse);
      } else {
        // Try to refresh
        this.refreshToken().subscribe();
      }
    }
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
