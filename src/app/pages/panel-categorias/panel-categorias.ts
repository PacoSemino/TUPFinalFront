import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Categoria } from '../../interfaces/categoria';
import { CategoriasService } from '../../services/categorias';

@Component({
  imports: [RouterLink],
  selector: 'app-panel-categorias',
  styleUrl: './panel-categorias.scss',
  templateUrl: './panel-categorias.html',
})
export class PanelCategoriasComponent {
  private categoriasService = inject(CategoriasService);
  categorias = signal<Categoria[] | null>(null);

  async ngOnInit() {
    this.categorias.set(await this.categoriasService.getCategorias());
  }

  async onDelete(categoria: Categoria) {
    await this.categoriasService.delete(categoria.id);
    this.categorias.update(lista => lista?.filter(c => c.id !== categoria.id) ?? null);
    alert('Categoría eliminada correctamente');
  }


}
