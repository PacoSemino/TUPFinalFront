import { Injectable, inject } from '@angular/core';
import { Restaurante, RestauranteConfig } from '../interfaces/restaurante';
import { AuthService } from './auth';
import { Menu } from '../interfaces/menu';

@Injectable({
  providedIn: 'root',
})
export class RestuaranteService {

  private authService = inject(AuthService);

  async getRestaurante(): Promise<RestauranteConfig> {
    const response = await fetch('http://localhost:5186/api/restaurants/me', {
      headers: {
        Authorization: `Bearer ${this.authService.getStoredToken()}`
      }
    });

    if (!response.ok) {
      throw new Error('Error al obtener el restaurante');
    }

    return await response.json();
  }

  async getRestaurantes(): Promise<Restaurante[]> {
    const response = await fetch('http://localhost:5186/api/restaurants');

    if (!response.ok) {
      throw new Error('Error al obtener los restaurantes');
    }

    return response.json();
  }

  async getMenu(id: number): Promise<Menu> {
    const response = await fetch(
      `http://localhost:5186/api/restaurants/${id}/menu`
    );

    if (!response.ok) throw new Error('Error al obtener el menú');

    return response.json();
  }

  async modificarRestaurante(data: RestauranteConfig): Promise<boolean> {

    const response = await fetch('http://localhost:5186/api/restaurants/me', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.authService.getStoredToken()}`
      },
      body: JSON.stringify({
        ...data,
        happyInicio: data.happyInicio.length === 5 ? data.happyInicio + ':00' : data.happyInicio, //chekeamos si es igual a 5 x hh:mm y le agregamos :00 para que sea hh:mm:ss
        happyFin: data.happyFin.length === 5 ? data.happyFin + ':00' : data.happyFin,
      })
    });

    return response.ok;
  }
}