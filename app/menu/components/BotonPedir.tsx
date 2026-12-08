"use client";

import { agregarAlPedido } from "@/services/pedido-service";

interface Props {
  id: number;
  nombre: string;
  precio: number;
}

export default function BotonPedir({ id, nombre, precio }: Props) {
  function pedir() {
    // guardar el platillo en el pedido
    agregarAlPedido(id, nombre, precio);

    // ir a la página de mi pedido
    window.location.href = "/pedido";
  }

  return (
    <button
      onClick={pedir}
      className="bg-pink-500 text-white text-lg px-6 py-3 rounded-xl"
    >
      Pedir este platillo
    </button>
  );
}