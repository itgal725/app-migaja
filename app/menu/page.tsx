import { Card } from "@heroui/react";
import { obtenerPlatillos } from "@/services/platillos-service";
import SearchBox from "./components/SearchBox";
import Link from "next/link";

// colores de borde para las tarjetas
const colores = [
  "border-pink-400",
  "border-blue-400",
  "border-green-400",
  "border-yellow-400",
  "border-purple-400",
  "border-orange-400",
];

export default async function MenuPage() {
  // pedir los platillos a la API
  const platillos = await obtenerPlatillos();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Hoy toca consentirte, ¿Qué se te antoja?</h1>

      <div className="flex justify-center mb-8">
        <SearchBox />
      </div>

      <div className="text-center mb-8">
        <Link
          href="/pedido"
          className="bg-pink-400 text-white font-bold px-6 py-3 rounded-lg"
        >
          🧋 Mi pedido 🥗
        </Link>
      </div>
      {/* si no hay platillos mostramos un mensaje */}
      {platillos.length === 0 && (
        <p className="text-center">Por ahora no hay platillos en el menú.</p>
      )}

      {/* tarjetas de los platillos */}
      <div className="flex flex-wrap gap-6 justify-center">

        {platillos.map((platillo, indice) => (
          <Link key={platillo.id} href={`/menu/${platillo.id}`}>
            <Card className={`w-[260px] border-2 ${colores[indice % colores.length]}`}>
              {platillo.imagen && (
                <img
                  src={platillo.imagen}
                  alt={platillo.nombre}
                  className="w-full h-40 object-cover rounded-t-xl"
                />
              )}

              <Card.Header>
                <Card.Title>{platillo.nombre}</Card.Title>
                <Card.Description>{platillo.descripcion}</Card.Description>
                <span className="text-sm text-pink-300">{platillo.categoria}</span>
              </Card.Header>



              <Card.Footer className="flex justify-between">
                <span className="font-bold text-blue-400">
                  ${platillo.precio} MXN
                </span>

                {platillo.disponible ? (
                  <span className="text-green-500">Disponible</span>
                ) : (
                  <span className="text-red-500">Agotado</span>
                )}
              </Card.Footer>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}