export interface Platillo {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  categoria: string;
  imagen: string | null;
  disponible: boolean;
  tiempo: number;
  porcion: number;
  picante: boolean;
}
