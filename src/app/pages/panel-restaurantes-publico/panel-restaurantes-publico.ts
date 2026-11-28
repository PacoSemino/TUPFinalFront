import { Component, inject, signal } from '@angular/core';
import { RestuaranteService } from '../../services/restaurante';
import { Restaurante } from '../../interfaces/restaurante';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-panel-restaurantes-publico',
  styleUrl: './panel-restaurantes-publico.scss',
  templateUrl: './panel-restaurantes-publico.html',
})
export class PanelRestaurantesPublicoComponent {

  restuaranteService = inject(RestuaranteService);

  restaurantes = signal<Restaurante[]>([]);

  async ngOnInit() {
    const data = await this.restuaranteService.getRestaurantes();
    this.restaurantes.set(data);
  }
}