export interface Menu {
  id: number;
  nombre: string;
  happyInicio: string | null;
  happyFin: string | null;
  descuentoHappyHour: number | null;
  happyHourActivo: boolean;
  categorias: CategoriaMenu[];
}

export interface CategoriaMenu {
  id: number;
  nombre: string;
  productos: ProductoMenu[];
}

export interface ProductoMenu {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  destacado: boolean;
  descuento: number;
  happyHour: boolean;
  categoriaId: number;
  enHappyHour: boolean;
  precioFinal: number;
}