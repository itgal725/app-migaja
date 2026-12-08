import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@heroui/react";
import { obtenerPlatilloPorId } from "@/services/platillos-service";
import BotonPedir from "../components/BotonPedir";

interface Parametros {
  params: Promise<{
    id: string;
  }>;
}

export default async function DetallePlatillo({ params }: Parametros) {
  // leer el id de la dirección
  const { id } = await params;

  // buscar el platillo
  const platillo = await obtenerPlatilloPorId(Number(id));

  // si no existe, mostrar el error 404
  if (!platillo) {
    notFound();
  }

  return (
    <main className="p-8 flex flex-col items-center gap-6">
      <Link href="/menu" className="text-pink-400" text-2xl>
        Volver al menú
      </Link>

      <Card className="w-full max-w-3xl border-2 border-pink-400">
        <div className="flex flex-wrap gap-6 p-6">
          {/* imagen del platillo */}
          {platillo.imagen && (
            <img
              src={platillo.imagen}
              alt={platillo.nombre}
              className="w-72 h-72 object-cover rounded-xl"
            />
          )}

          {/* información del platillo */}
          <div className="flex flex-col gap-3 flex-1">
            <h1 className="text-3xl font-bold">{platillo.nombre}</h1>
            <span className="text-sm text-pink-300">{platillo.categoria}</span>
            <p>{platillo.descripcion}</p>

            <span className="text-2xl font-bold text-blue-400">
              ${platillo.precio} MXN
            </span>

            {platillo.disponible ? (
              <span className="text-green-500">Disponible</span>
            ) : (
              <span className="text-red-500">Agotado</span>
            )}

            <div className="flex flex-col gap-1">
              {/* solo se puede pedir si está disponible */}
              {platillo.disponible && (
                <BotonPedir
                  id={platillo.id}
                  nombre={platillo.nombre}
                  precio={platillo.precio}
                />
              )}
              <span>Tiempo de preparación: {platillo.tiempo} min</span>
              <span>
                Porción:{" "}
                {platillo.porcion === 1
                  ? "1 persona"
                  : `${platillo.porcion} personas`}
              </span>
              <span>Picante: {platillo.picante ? "Con picante" : "Sin picante"}</span>
            </div>
          </div>
        </div>
      </Card>
    </main>
  );
}