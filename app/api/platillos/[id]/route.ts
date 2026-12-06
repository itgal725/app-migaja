import { obtenerPlatilloPorId, actualizarPlatillo } from "../dataSource";

// tipo para los parámetros de la ruta
interface Parametros {
  params: Promise<{
    id: string;
  }>;
}

// GET: api/platillos/:id
// regresa un platillo por su id
export async function GET(request: Request, { params }: Parametros) {
  const { id } = await params;

  const platillo = await obtenerPlatilloPorId(Number(id));

  // si no existe
  if (!platillo) {
    return Response.json(
      { error: true, message: "El platillo no existe" },
      { status: 404 }
    );
  }

  return Response.json(platillo);
}

// PUT: api/platillos/:id
// actualiza un platillo
export async function PUT(request: Request, { params }: Parametros) {
  const { id } = await params;

  // leer el body con los cambios
  const body = await request.json();

  const platillo = await actualizarPlatillo(Number(id), body);

  // si no existe
  if (!platillo) {
    return Response.json(
      { error: true, message: "El platillo no existe" },
      { status: 404 }
    );
  }

  return Response.json({
    status: "success",
    message: "Platillo actualizado",
    platillo: platillo,
  });
}