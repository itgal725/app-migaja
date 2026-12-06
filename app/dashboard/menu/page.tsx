import Link from "next/link";
import { Table } from "@heroui/react";
import { obtenerPlatillos } from "@/services/platillos-service";

export default async function AdminMenuPage() {
  // pedir los platillos a la API
  const platillos = await obtenerPlatillos();

  return (
    <main className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Administrar menú</h1>

        {/* botón para ir al formulario de agregar */}
        <Link
          href="/dashboard/menu/nuevo"
          className="bg-pink-500 text-white px-4 py-2 rounded-lg"
        >
          Agregar platillo
        </Link>
      </div>

      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Platillos" className="min-w-[600px]">
            <Table.Header>
              <Table.Column isRowHeader>Nombre</Table.Column>
              <Table.Column>Descripción</Table.Column>
              <Table.Column>Categoría</Table.Column>
              <Table.Column>Precio</Table.Column>
              <Table.Column>Disponible</Table.Column>
              <Table.Column>Acciones</Table.Column>
            </Table.Header>

            <Table.Body>
              {platillos.map((platillo) => (
                <Table.Row key={platillo.id}>
                  <Table.Cell>{platillo.nombre}</Table.Cell>
                  <Table.Cell>{platillo.descripcion}</Table.Cell>
                  <Table.Cell>{platillo.categoria}</Table.Cell>
                  <Table.Cell>${platillo.precio}</Table.Cell>
                  <Table.Cell>{platillo.disponible ? "Sí" : "No"}</Table.Cell>
                  <Table.Cell>
                    {/* link para editar este platillo */}
                    <Link
                      href={`/dashboard/menu/${platillo.id}`}
                      className="text-pink-400"
                    >
                      Editar
                    </Link>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </main>
  );
}