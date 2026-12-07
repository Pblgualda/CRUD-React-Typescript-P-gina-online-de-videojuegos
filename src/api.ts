// Cliente api: GET, POST, PUT y DELETE — §15.1.1
import type { Videojuego, NuevoVideojuego } from "./tipos.ts";

const URL_VIDEOJUEGOS = "http://localhost:3000/videojuegos";

async function peticion<T>(url: string, opciones?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...opciones,
  });
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const api = {
  listar: (signal?: AbortSignal) => peticion<Videojuego[]>(URL_VIDEOJUEGOS, { signal }),

  crear: (datos: NuevoVideojuego) =>
    peticion<Videojuego>(URL_VIDEOJUEGOS, {
      method: "POST",
      body: JSON.stringify(datos),
    }),

  actualizar: (id: number, datos: NuevoVideojuego) =>
    peticion<Videojuego>(`${URL_VIDEOJUEGOS}/${id}`, {
      method: "PUT",
      body: JSON.stringify({ ...datos, id }),
    }),

  eliminar: (id: number) =>
    peticion<unknown>(`${URL_VIDEOJUEGOS}/${id}`, { method: "DELETE" }),
};

