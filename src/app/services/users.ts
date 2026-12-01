import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth';
import { UserModifiedRequest } from '../interfaces/user';

@Injectable({
  providedIn: 'root',
})
export class UsersService {

  authService = inject(AuthService);

  async getMe(): Promise<UserModifiedRequest> {
    const response = await fetch('http://localhost:5186/api/users/me', {
      headers: { Authorization: `Bearer ${this.authService.getStoredToken()}` }
    });
    if (!response.ok) throw new Error('No se pudo cargar el perfil');
    return response.json();
  }

  async modify(data: UserModifiedRequest): Promise<boolean> {
    const response = await fetch('http://localhost:5186/api/users/me', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.authService.getStoredToken()}`
      },
      body: JSON.stringify(data)
    });

    return response.ok;
  }

  async delete(): Promise<boolean> {
    const response = await fetch('http://localhost:5186/api/users/me', {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${this.authService.getStoredToken()}`
      }
    });

    return response.ok;
  }
}