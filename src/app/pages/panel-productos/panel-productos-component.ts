import { ActivatedRoute, RouterLink } from '@angular/router';
import { Productos } from '../../services/productos';
import { Component, inject, signal } from '@angular/core';
import { Producto } from '../../interfaces/producto';

@Component({
  imports: [RouterLink],
  selector: 'app-panel-productos-component',
  styleUrl: '../panel-categorias/panel-categorias.scss',
  templateUrl: './panel-productos-component.html',
})
export class PanelProductosComponent {
  mensaje = signal('');

  productosService = inject(Productos);
  route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.params['id']);

  productos = signal<Producto[]>([]);

  async ngOnInit() {
    const data = await this.productosService.getProductosByCategoriaId(this.id);
    this.productos.set(data);
  }

  async onDelete(producto: Producto) {
    if (!confirm('¿Deseás eliminar el producto?')) return;

    try {
      await this.productosService.delete(producto.id);
      await this.ngOnInit();
      this.mensaje.set('Producto eliminado correctamente');
    } catch {
      this.mensaje.set('Error al eliminar el producto');
    }
  }
}