import Link from "next/link";
import { Card } from "@heroui/react";
import { buscarPlatillos } from "@/services/platillos-service";

// colores de borde para las tarjetas
const colores = [
    "border-pink-400",
    "border-blue-400",
    "border-green-400",
    "border-yellow-400",
    "border-purple-400",
    "border-orange-400",
];

interface Parametros {
    params: Promise<{
        q: string;
    }>;
}

export default async function BuscarPage({ params }: Parametros) {
    // leer el texto de la dirección
    const { q } = await params;
    const texto = decodeURIComponent(q);

    // buscar los platillos
    const platillos = await buscarPlatillos(texto);

    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold text-center mb-2">Resultados</h1>
            <p className="text-center mb-6">Búsqueda: {texto}</p>

            <div className="text-center mb-8">
                <Link href="/menu" className="text-pink-400" text-2xl>
                    Volver al menú
                </Link>
            </div>

            {/* si no hay resultados */}
            {platillos.length === 0 && (
                <p className="text-center">No se encontraron platillos</p>
            )}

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