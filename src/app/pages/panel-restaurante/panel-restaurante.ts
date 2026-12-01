import { Component, inject, signal } from '@angular/core';
import { RestauranteConfig } from '../../interfaces/restaurante';
import { form, FormField, required } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { RestuaranteService } from '../../services/restaurante';

@Component({
  selector: 'app-panel-restaurante',
  imports: [FormField, RouterLink],
  templateUrl: './panel-restaurante.html',
  styleUrl: './panel-restaurante.scss',
})
export class PanelRestauranteComponent {
  mensaje = signal('');
  restuaranteService = inject(RestuaranteService);

  restauranteChangeModel = signal<RestauranteConfig>({
    nombre: '',
    happyInicio: '',
    happyFin: '',
    descuentoPorcentaje: 0,
  });

  formRestauranteChange = form(this.restauranteChangeModel, (data) => {
    required(data.nombre);
    required(data.happyInicio);
    required(data.happyFin);
    required(data.descuentoPorcentaje);
  });

  async ngOnInit(): Promise<void> {
    const data = await this.restuaranteService.getRestaurante();
    this.restauranteChangeModel.set({
      ...data,
      happyInicio: data.happyInicio ?? '',
      happyFin: data.happyFin ?? '',
    });
  }

  async modificarRestaurante(data: RestauranteConfig): Promise<boolean> {
    return this.restuaranteService.modificarRestaurante(data);
  }

  async onsubmit(event: Event) {
    event.preventDefault();

    if (this.formRestauranteChange().invalid()) return;

    const result = await this.modificarRestaurante(this.restauranteChangeModel());

    if (result) {
      this.mensaje.set('Restaurante actualizado correctamente');
    } else {
      this.mensaje.set('Error al actualizar el restaurante');
    }
  }
}
