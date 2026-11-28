import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RestuaranteService } from '../../services/restaurante';
import { Menu } from '../../interfaces/menu';

@Component({
  imports: [RouterLink],
  selector: 'app-panel-menu-publico',
  styleUrl: './panel-menu-publico.scss',
  templateUrl: './panel-menu-publico.html',
})
export class PanelMenuPublicoComponent {

  restauranteService = inject(RestuaranteService);
  route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.params['id']);

  menu = signal<Menu | null>(null);
  categoriaId = signal(0);
  nombre = signal('');

  async ngOnInit() {
    const data = await this.restauranteService.getMenu(this.id);
    this.menu.set(data);
  }
}