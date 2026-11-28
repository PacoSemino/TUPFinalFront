import { Component, inject, signal } from '@angular/core';
import { form, FormField, maxLength, required } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CategoriasService } from '../../services/categorias';

@Component({
  imports: [FormField, RouterLink],
  templateUrl: './panelActionCategoria.html',
  styleUrl: '../panel-restaurante/panel-restaurante.scss',
})
export class PanelActionCategoriaComponent {

  categoriasService = inject(CategoriasService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  id = this.route.snapshot.paramMap.get('id'); //obtenemos la categoria id  de la url 

  categoriaModel = signal({
    nombre: ''
  });

  formCategoria = form(this.categoriaModel, data => {
    required(data.nombre);
    maxLength(data.nombre, 50);
  });

  async ngOnInit() {
    if (this.id === null) return;

    const categorias = await this.categoriasService.getCategorias();
    const categoria = categorias.find(c => c.id === Number(this.id));

    if (categoria) {
      this.categoriaModel.set({
        nombre: categoria.nombre
      });
    }
  }

  async onsubmit(event: Event) {
    event.preventDefault();

    if (this.formCategoria().invalid()) return;

    await this.categoriasService.guardar(
      this.id === null ? null : Number(this.id),
      this.categoriaModel().nombre.trim()
    );

    alert('Categoría guardada correctamente');
    this.router.navigate(['/categorias']);

  }
}