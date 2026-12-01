import { Injectable } from '@angular/core';
import {
  LoginRequest,
  AuthenticationResponse,
  RegisterRequest
} from '../interfaces/auth';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  async login(loginData: LoginRequest): Promise<boolean> {
    const response = await fetch(
      'http://localhost:5186/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData),
      }
    );

    return this.saveAuthenticationToken(response);
  }

  async register(registerData: RegisterRequest): Promise<boolean> {
    const response = await fetch(
      'http://localhost:5186/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerData),
      }
    );

    return response.ok; // response.ok es una propiedad que devuelve true si el código HTTP está entre 200 y 299, en los demas casos devuelve false 4xx y 5xx
  }

  private async saveAuthenticationToken(
    response: Response
  ): Promise<boolean> {
    if (!response.ok) return false;

    const data: AuthenticationResponse = await response.json();
    const token = data.token || data.accessToken || data.jwt;

    if (!token) return false;

    localStorage.setItem('token', token);
    return true;
  }

  logout(): void {
    localStorage.removeItem('token');
  }

  getStoredToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getStoredToken(); // La primera negación (!) convierte el valor en booleano e invierte su sentido. La segunda (!) lo vuelve a invertir
  }
}