import type { Videojuego } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface VideojuegoCardProps {
  videojuego: Videojuego;
  onEditar: (videojuego: Videojuego) => void;
  onBorrar: (id: number) => void;
}

export function VideojuegoCard({ videojuego, onEditar, onBorrar }: VideojuegoCardProps) {
  return (
    <article>
      <h3>{videojuego.nombre}</h3>
      <p>Año de lanzamiento: {videojuego.anioLanzamiento}</p>
      <p>Géneros: {videojuego.generos.join(", ")}</p>
      <p>Número de jugadores: {videojuego.numeroJugadores}</p>
      <p>Desarrolladora: {videojuego.desarrolladora}</p>
      <p>Precio: {videojuego.precio.toFixed(2)}</p>
      <p>Idiomas: {videojuego.idiomas.join(", ")}</p>
      <p>Plataformas: {videojuego.plataformas}</p>
      <p>Descatalogado: {videojuego.descatalogado ? "Sí" : "No"}</p>
      <div>
        <Boton onClick={() => onEditar(videojuego)}>Editar</Boton>
        <Boton onClick={() => onBorrar(videojuego.id)}>Borrar</Boton>
      </div>
    </article>
  );
}
