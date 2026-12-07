"use client";

import { SyntheticEvent } from "react";
import { Button, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { Platillo } from "@/app/api/platillos/data";
import { guardarPlatillo, actualizarPlatillo } from "@/services/platillos-service";

interface Props {
  platillo: Platillo;
}

/**
 * formulario para agregar o editar un platillo
 * si el id es 0, crea uno nuevo; si no, actualiza
 */
export function PlatilloForm({ platillo }: Props) {
  async function enviarFormulario(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    // leer lo que escribió la persona
    const formData = new FormData(e.currentTarget);
    const datos = Object.fromEntries(formData) as unknown as Partial<Platillo>;

    try {
      if (platillo.id === 0) {
        // platillo nuevo
        await guardarPlatillo(datos);
      } else {
        // platillo que ya existe
        await actualizarPlatillo(platillo.id, datos);
      }

      alert("Platillo guardado");

      // regresar a la lista
      window.location.href = "/dashboard/menu";
    } catch (error) {
      console.log(error);
      alert("No se pudo guardar el platillo");
    }
  }

  return (
    <Form className="flex w-96 flex-col gap-4" onSubmit={enviarFormulario}>
      <TextField
        isRequired
        name="nombre"
        defaultValue={platillo.nombre}
        validate={(value) => {
          if (value.length < 3) {
            return "No mientas eso no es platillo";
          }
          return null;
        }}
      >
        <Label>Nombre</Label>
        <Input placeholder="licuado de papá antonio" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="descripcion"
        defaultValue={platillo.descripcion}
        validate={(value) => {
          if (value.length < 5) {
            return "Escribe lo que cocinaaaas";
          }
          return null;
        }}
      >
        <Label>Descripción</Label>
        <Input placeholder="Verduras saludables" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="precio"
        defaultValue={platillo.id === 0 ? "" : String(platillo.precio)}
        validate={(value) => {
          if (value.length < 1) {
            return "estas segura que no vale nadaa???";
          }
          return null;
        }}
      >
        <Label>Precio</Label>
        <Input placeholder="10" />
        <FieldError />
      </TextField>

      <TextField
        isRequired
        name="categoria"
        defaultValue={platillo.categoria}
        validate={(value) => {
          if (value.length < 3) {
            return "Eso no es un tipo de comida";
          }
          return null;
        }}
      >
        <Label>Categoría</Label>
        <Input placeholder="Postres, guisado, bebidas" />
        <FieldError />
      </TextField>

      <TextField name="imagen" defaultValue={platillo.imagen || ""}>
        <Label>Imagen (link)</Label>
        <Input placeholder="Pega el link de la fotito de tu comida" />
        <FieldError />
      </TextField>

      {/* selector de disponibilidad */}
      <div className="flex flex-col gap-1">
        <label htmlFor="disponible">Disponible</label>
        <select
          id="disponible"
          name="disponible"
          defaultValue={platillo.disponible ? "true" : "false"}
          className="border rounded-lg px-3 py-2"
        >
          <option value="true">Sí</option>
          <option value="false">No</option>
        </select>
      </div>

      <div className="flex gap-2">
        <Button type="submit">Guardar</Button>
        <Button type="reset" variant="secondary">
          Borrar
        </Button>
      </div>
    </Form>
  );
}