// cómo se guarda cada platillo en el pedido
export interface ItemPedido {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
}

// nombre con el que se guarda en el navegador
const CLAVE = "pedido";

// leer el pedido guardado
export function obtenerPedido(): ItemPedido[] {
  const guardado = localStorage.getItem(CLAVE);

  // si no hay nada guardado, regresamos una lista vacía
  if (!guardado) return [];

  return JSON.parse(guardado) as ItemPedido[];
}

// agregar un platillo al pedido
export function agregarAlPedido(id: number, nombre: string, precio: number) {
  const pedido = obtenerPedido();

  // buscar si el platillo ya estaba en el pedido
  const existente = pedido.find((item) => item.id === id);

  if (existente) {
    // si ya estaba, le sumamos 1 a la cantidad
    existente.cantidad = existente.cantidad + 1;
  } else {
    // si no estaba, lo agregamos
    pedido.push({ id, nombre, precio, cantidad: 1 });
  }

  localStorage.setItem(CLAVE, JSON.stringify(pedido));
}

// vaciar el pedido
export function vaciarPedido() {
  localStorage.removeItem(CLAVE);
}