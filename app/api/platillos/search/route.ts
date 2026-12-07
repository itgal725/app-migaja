import { obtenerPlatillos } from "../dataSource";

// GET: api/platillos/search?q=texto
// busca por nombre o categoría
export async function GET(request: Request) {
  // leer el texto que viene después de ?q=
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");

  // si no viene texto
  if (!q) {
    return Response.json(
      { error: true, message: "Falta el texto de búsqueda" },
      { status: 400 }
    );
  }

  // pasar todo a minúsculas para que "Papas" y "papas" den lo mismo
  const texto = q.toLowerCase();

  const platillos = await obtenerPlatillos();

  const resultados = platillos.filter(
    (platillo) =>
      platillo.nombre.toLowerCase().includes(texto) ||
      platillo.categoria.toLowerCase().includes(texto)
  );

  return Response.json(resultados);
}