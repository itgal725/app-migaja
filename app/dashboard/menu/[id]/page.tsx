import { notFound } from "next/navigation";
import { obtenerPlatilloPorId } from "@/services/platillos-service";
import { PlatilloForm } from "../components/PlatilloForm";

interface Parametros {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditarPlatillo({ params }: Parametros) {
  // leer el id de la dirección
  const { id } = await params;

  // buscar el platillo
  const platillo = await obtenerPlatilloPorId(Number(id));

  // si no existe, mostrar el error 404
  if (!platillo) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Editar platillo</h1>
      <PlatilloForm platillo={platillo} />
    </main>
  );
}