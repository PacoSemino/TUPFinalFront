export interface DatosProducto {
  categoriaId: number;
  nombre: string;
  descripcion: string;
  precio: number;
  destacado: boolean;
}

export interface Producto extends DatosProducto {
  id: number;
  descuento: number;
  happyHour: boolean;
}
