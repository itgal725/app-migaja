import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { Platillo } from "./data";

// leer todos los platillos
export async function obtenerPlatillos(): Promise<Platillo[]> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("platillos")
    .select("*")
    .order("id");

  // si hay error, lo mostramos y regresamos una lista vacía
  if (error) {
    console.log(error);
    return [];
  }

  return data as Platillo[];
}

// leer un platillo por su id
export async function obtenerPlatilloPorId(id: number): Promise<Platillo | null> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("platillos")
    .select("*")
    .eq("id", id);

  // si hay error o no hay resultados, regresamos null
  if (error || !data || data.length === 0) {
    return null;
  }

  return data[0] as Platillo;
}

// agregar un platillo nuevo
export async function crearPlatillo(platillo: Partial<Platillo>): Promise<Platillo | null> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("platillos")
    .insert(platillo)
    .select("*");

  if (error || !data || data.length === 0) {
    console.log(error);
    return null;
  }

  return data[0] as Platillo;
}

// actualizar un platillo
export async function actualizarPlatillo(id: number, cambios: Partial<Platillo>): Promise<Platillo | null> {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase
    .from("platillos")
    .update(cambios)
    .eq("id", id)
    .select("*");

  if (error || !data || data.length === 0) {
    console.log(error);
    return null;
  }

  return data[0] as Platillo;
}