import { ActivatedRoute, RouterLink } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { RestuaranteService } from '../../services/restaurante';
import { Menu, ProductoMenu } from '../../interfaces/menu';

@Component({
  imports: [RouterLink],
  selector: 'app-panel-productos-publico-component',
  styleUrl: './panel-productos-public-component.scss',
  templateUrl: './panel-productos-public-component.html',
})
export class PanelProductosPublicoComponent {

  restauranteService = inject(RestuaranteService);
  route = inject(ActivatedRoute);

  restauranteId = Number(this.route.snapshot.params['id']);
  productoId = Number(this.route.snapshot.params['productoId']);

  menu = signal<Menu | null>(null);
  producto = signal<ProductoMenu | null>(null);

  async ngOnInit() {
    const carta = await this.restauranteService.getMenu(this.restauranteId);
    this.menu.set(carta);

    const productos = carta.categorias.flatMap(c => c.productos);
    const producto = productos.find(p => p.id === this.productoId);

    this.producto.set(producto ?? null);
  }
}