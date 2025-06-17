export interface Producto {
  id?: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  categoria_id: number | null;
  impuesto_id: number | null;
  stock?: number; // Solo para negocios que lo necesiten
}
