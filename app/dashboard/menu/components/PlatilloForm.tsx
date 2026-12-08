"use client";

import { SyntheticEvent } from "react";
import { Button, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { Platillo } from "@/app/api/platillos/data";
import { guardarPlatillo, actualizarPlatillo } from "@/services/platillos-service";

// listas de opciones para los selectores
const categorias = [
  "postre",
  "cremas/sopas",
  "guisado",
  "botana",
  "aguas frescas",
  "refrescos",
];

const tiempos = [10, 15, 20, 25, 30];

const porciones = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
  31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
  41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
];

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

      {/* selector de categoría */}
      <div className="flex flex-col gap-1">
        <label htmlFor="categoria">Categoría</label>
        <select
          id="categoria"
          name="categoria"
          required
          defaultValue={platillo.categoria}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">Elige una categoría</option>
          {categorias.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>
      </div>

      {/* selector de tiempo de preparación */}
      <div className="flex flex-col gap-1">
        <label htmlFor="tiempo">Tiempo de preparación</label>
        <select
          id="tiempo"
          name="tiempo"
          defaultValue={String(platillo.tiempo)}
          className="border rounded-lg px-3 py-2"
        >
          {tiempos.map((tiempo) => (
            <option key={tiempo} value={tiempo}>
              {tiempo} min
            </option>
          ))}
        </select>
      </div>

      {/* selector de porción */}
      <div className="flex flex-col gap-1">
        <label htmlFor="porcion">Porción</label>
        <select
          id="porcion"
          name="porcion"
          defaultValue={String(platillo.porcion)}
          className="border rounded-lg px-3 py-2"
        >
          {porciones.map((porcion) => (
            <option key={porcion} value={porcion}>
              {porcion === 1 ? "1 persona" : `${porcion} personas`}
            </option>
          ))}
        </select>
      </div>

      {/* selector de picante */}
      <div className="flex flex-col gap-1">
        <label htmlFor="picante">¿Es picante?</label>
        <select
          id="picante"
          name="picante"
          defaultValue={platillo.picante ? "true" : "false"}
          className="border rounded-lg px-3 py-2"
        >
          <option value="false">No</option>
          <option value="true">Sí</option>
        </select>
      </div>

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

      <button className="flex gap-2">
        <Button type="submit">Guardar</Button>
        <Button type="reset" variant="secondary">
          Borrar
        </Button>
      </button>
    </Form>
  );
}