import { obtenerPlatillos, crearPlatillo } from "./dataSource";

// GET: api/platillos
// regresa todos los platillos
export async function GET() {
  const platillos = await obtenerPlatillos();
  return Response.json(platillos);
}

// POST: api/platillos
// agrega un platillo nuevo
export async function POST(request: Request) {
  // leer el body
  const body = await request.json();

  // guardarlo en Supabase
  const platillo = await crearPlatillo(body);

  // si no se pudo guardar
  if (!platillo) {
    return Response.json(
      { error: true, message: "No se pudo guardar el platillo" },
      { status: 500 }
    );
  }

  return Response.json({
    status: "success",
    message: "Platillo guardado",
    platillo: platillo,
  });
}