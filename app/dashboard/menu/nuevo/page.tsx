import { Platillo } from "@/app/api/platillos/data";
import { PlatilloForm } from "../components/PlatilloForm";

export default function NuevoPlatillo() {
  // datos de inicio para un platillo nuevo
  const platillo: Platillo = {
  id: 0,
  nombre: "",
  descripcion: "",
  precio: 0,
  categoria: "",
  imagen: "",
  disponible: true,
  tiempo: 10,
  porcion: 1,
  picante: false,
};

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Agregar platillo</h1>
      <PlatilloForm platillo={platillo} />
    </main>
  );
}