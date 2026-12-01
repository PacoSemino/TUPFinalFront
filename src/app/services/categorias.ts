import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth';
import { Categoria } from '../interfaces/categoria';

@Injectable({
  providedIn: 'root',
})
export class CategoriasService {

  authService = inject(AuthService);

  async delete(id: number): Promise<void> {
    const response = await fetch(`'http://localhost:5186/api/categories'/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${this.authService.getStoredToken()}`
      }
    });

    if (!response.ok) throw new Error('Error al eliminar');
  }

  async guardar(id: number | null, nombre: string): Promise<Categoria> {
    const response = await fetch(id ? `'http://localhost:5186/api/categories'/${id}` : 'http://localhost:5186/api/categories', {
      method: id ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.authService.getStoredToken()}`
      },
      body: JSON.stringify({ nombre })
    });

    if (!response.ok) throw new Error('Error al guardar');

    return response.json();
  }

  async getCategorias(): Promise<Categoria[]> {
    const response = await fetch(
      'http://localhost:5186/api/restaurants/me/categories',
      {
        headers: {
          Authorization: `Bearer ${this.authService.getStoredToken()}`
        }
      }
    );

    if (!response.ok) throw new Error('Error al obtener categorías');

    return response.json();
  }
}