import { DatosProducto, Producto } from '../interfaces/producto';
import { AuthService } from './auth';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Productos {

  authService = inject(AuthService);

  async getProductosByCategoriaId(id: number): Promise<Producto[]> {
    const response = await fetch(
      `http://localhost:5186/api/restaurants/me/categories/${id}/products`,
      {
        headers: {
          Authorization: `Bearer ${this.authService.getStoredToken()}`
        }
      }
    );

    if (!response.ok) throw new Error('Error al obtener productos');

    return response.json();
  }

  async delete(id: number): Promise<void> {
    const response = await fetch(`http://localhost:5186/api/products/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${this.authService.getStoredToken()}`
      }
    });

    if (!response.ok) throw new Error('Error al eliminar producto');
  }

  async guardar(id: number | null, data: DatosProducto): Promise<Producto> {
    const response = await fetch(id ? `http://localhost:5186/api/products/${id}` : 'http://localhost:5186/api/products', {
      method: id ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.authService.getStoredToken()}`
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) throw new Error('Error al guardar producto');

    return response.json();
  }


  async guardarPromocion(id: number, cambio: { descuento: number } | { happyHour: boolean }): Promise<Producto> {
    const ruta = 'descuento' in cambio ? 'descuento' : 'happy-hour';
    const response = await fetch('http://localhost:5186/api/products/' + id + '/' + ruta, {
      method: 'PATCH',
      headers: {
        Authorization: 'Bearer ' + this.authService.getStoredToken(),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(cambio)
    });
    if (!response.ok) throw new Error('Error al actualizar la promoción');
    return response.json();
  }
}
