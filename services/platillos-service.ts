import { Platillo } from "@/app/api/platillos/data";

// dirección base de la API
const API_URL = process.env.NEXT_PUBLIC_API_URL;

// armar la ruta completa de un endpoint
function armarRuta(ruta: string): string {
  if (!API_URL) {
    throw new Error("Falta la dirección base de la API");
  }
  return `${API_URL.replace(/\/$/, "")}${ruta}`;
}

// GET: leer todos los platillos
export async function obtenerPlatillos(): Promise<Platillo[]> {
  const respuesta = await fetch(armarRuta("/platillos"), {
    cache: "no-store",
  });

  if (!respuesta.ok) {
    throw new Error(`Error al obtener los platillos: ${respuesta.status}`);
  }

  return (await respuesta.json()) as Platillo[];
}

// GET: leer un platillo por su id
export async function obtenerPlatilloPorId(id: number | string): Promise<Platillo | null> {
  const respuesta = await fetch(armarRuta(`/platillos/${id}`), {
    cache: "no-store",
  });

  if (!respuesta.ok) {
    // si no existe, regresamos null
    if (respuesta.status === 404) return null;
    throw new Error(`Error al obtener el platillo: ${respuesta.status}`);
  }

  return (await respuesta.json()) as Platillo;
}

// POST: guardar un platillo nuevo
export async function guardarPlatillo(platillo: Partial<Platillo>) {
  const respuesta = await fetch(armarRuta("/platillos"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(platillo),
  });

  if (!respuesta.ok) {
    throw new Error(`Error al guardar el platillo: ${respuesta.status}`);
  }

  return await respuesta.json();
}

// PUT: actualizar un platillo
export async function actualizarPlatillo(id: number, cambios: Partial<Platillo>) {
  const respuesta = await fetch(armarRuta(`/platillos/${id}`), {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cambios),
  });

  if (!respuesta.ok) {
    throw new Error(`Error al actualizar el platillo: ${respuesta.status}`);
  }

  return await respuesta.json();
}

// GET: buscar platillos por nombre o categoría
export async function buscarPlatillos(texto: string): Promise<Platillo[]> {
  const respuesta = await fetch(
    armarRuta(`/platillos/search?q=${encodeURIComponent(texto)}`),
    { cache: "no-store" }
  );

  if (!respuesta.ok) {
    throw new Error(`Error al buscar platillos: ${respuesta.status}`);
  }

  return (await respuesta.json()) as Platillo[];
}