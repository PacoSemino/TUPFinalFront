import { Component, inject, signal } from '@angular/core';
import { form, FormField, min, required } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Productos } from '../../services/productos';
import { DatosProducto, Producto } from '../../interfaces/producto';

@Component({
  imports: [FormField, RouterLink],
  selector: 'app-panel-action-producto',
  styleUrl: './panel-action-producto.scss',
  templateUrl: './panel-action-producto.html',
})
export class PanelActionProducto {
  mensaje = signal('');

  productosService = inject(Productos);
  router = inject(Router);
  route = inject(ActivatedRoute);

  categoriaId = Number(this.route.snapshot.params['id']);
  productoId = this.route.snapshot.params['productoId'];

  actual = signal<Producto | null>(null);

  productoModel = signal<DatosProducto>({
    nombre: '',
    descripcion: '',
    precio: 0,
    destacado: false,
    categoriaId: this.categoriaId
  });

  formProducto = form(this.productoModel, data => {
    required(data.nombre);
    required(data.precio);
  });

  async ngOnInit() {
    if (!this.productoId) return;

    const productos = await this.productosService.getProductosByCategoriaId(this.categoriaId);
    const producto = productos.find(p => p.id === Number(this.productoId));

    if (producto) {
      this.actual.set(producto);
      this.productoModel.set({
        nombre: producto.nombre,
        descripcion: producto.descripcion,
        precio: producto.precio,
        destacado: producto.destacado,
        categoriaId: producto.categoriaId
      });
    }
  }

  async onsubmit(event: Event) {
    event.preventDefault();

    if (this.formProducto().invalid()) return;

    try {
      await this.productosService.guardar(
        this.productoId ? Number(this.productoId) : null,
        this.productoModel()
      );

      this.router.navigate(['/categorias', this.categoriaId, 'productos']);
    } catch {
      this.mensaje.set('Error al guardar producto');
    }
  }

  async cambiarPromocion(cambio: { descuento: number } | { happyHour: boolean }) {
    try {
      const producto = await this.productosService.guardarPromocion(
        Number(this.productoId), cambio
      );

      this.actual.set(producto);
      this.mensaje.set('Promoción actualizada');
    } catch {
      this.mensaje.set('Error al actualizar promoción');
    }
  }
}