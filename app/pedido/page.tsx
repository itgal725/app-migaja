"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ItemPedido, obtenerPedido, vaciarPedido } from "@/services/pedido-service";

export default function PedidoPage() {
  // lo que lleva el cliente en su pedido
  const [pedido, setPedido] = useState<ItemPedido[]>([]);

  // datos para el mensaje de gracias
  const [finalizado, setFinalizado] = useState(false);
  const [resumen, setResumen] = useState<ItemPedido[]>([]);
  const [totalFinal, setTotalFinal] = useState(0);
  
  // al abrir la página, leer el pedido guardado
  useEffect(() => {
    setPedido(obtenerPedido());
  }, []);

  // calcular el total de dinero y de platillos
  let total = 0;
  let cantidadTotal = 0;
  pedido.forEach((item) => {
    total = total + item.precio * item.cantidad;
    cantidadTotal = cantidadTotal + item.cantidad;
  });

  // botón vaciar mi pedido
  function vaciar() {
    vaciarPedido();
    setPedido([]);
  }

  // botón finalizar pedido
  function finalizar() {
    setResumen(pedido);
    setTotalFinal(total);
    setFinalizado(true);
  }

  // botón aceptar del mensaje de gracias
  function aceptar() {
    vaciarPedido();
    setPedido([]);
    setResumen([]);
    setFinalizado(false);
  }

  // mensaje de gracias con el resumen
  if (finalizado) {
    return (
      <main className="p-8 flex flex-col items-center gap-4">
        <h1 className="text-3xl font-bold">¡Gracias por tu pedido!</h1>
        <div className="flex flex-col gap-2 w-full max-w-md">
          {resumen.map((item) => (
            <div key={item.id} className="flex justify-between">
              <span>
                {item.cantidad} x {item.nombre}
              </span>
              <span>${item.precio * item.cantidad} MXN</span>
            </div>
          ))}
        </div>

        <p className="text-2xl font-bold text-blue-400">
          Total: ${totalFinal} MXN
        </p>

        <button
          onClick={aceptar}
          className="bg-pink-500 text-white px-6 py-3 rounded-xl"
        >
          Aceptar
        </button>
      </main>
    );
  }

  return (
    <main className="p-8 flex flex-col items-center gap-4">
      <h1 className="text-3xl font-bold">Mi pedido</h1>

      <Link href="/menu" className="text-pink-400">
        Volver al menú
      </Link>

      {/* si no hay nada en el pedido */}
      {pedido.length === 0 && <p>Tu pedido está vacío</p>}

      {pedido.length > 0 && (
        <div className="flex flex-col gap-4 w-full max-w-md">
          <p>Llevas {cantidadTotal} platillo(s)</p>

          {pedido.map((item) => (
            <div
              key={item.id}
              className="flex justify-between border-b border-gray-600 pb-2"
            >
              <div className="flex flex-col">
                <span className="font-bold">{item.nombre}</span>
                <span>
                  ${item.precio} MXN x {item.cantidad}
                </span>
              </div>
              <span>${item.precio * item.cantidad} MXN</span>
            </div>
          ))}

          <p className="text-2xl font-bold text-blue-400">Total: ${total} MXN</p>

          <div className="flex gap-4">
            <button
              onClick={vaciar}
              className="border-2 border-pink-500 text-pink-400 px-6 py-3 rounded-xl"
            >
              Vaciar mi pedido
            </button>
            <button
              onClick={finalizar}
              className="bg-pink-500 text-white px-6 py-3 rounded-xl"
            >
              Finalizar pedido
            </button>
          </div>
        </div>
      )}
    </main>
  );
}