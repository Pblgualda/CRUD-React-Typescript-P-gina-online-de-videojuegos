import type { Videojuego } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface VideojuegoRowProps {
  videojuego: Videojuego;
  indice: number;
  onEditar: (id: number) => void;
  onBorrar: (id: number) => void;
}

export function VideojuegoRow({ videojuego, indice, onEditar, onBorrar }: VideojuegoRowProps) {
  return (
    <tr>
      <td>{indice + 1}</td>
      <td>{videojuego.nombre}</td>
      <td>{videojuego.anioLanzamiento}</td>
      <td>{videojuego.generos.join(", ")}</td>
      <td>{videojuego.numeroJugadores}</td>
      <td>{videojuego.desarrolladora}</td>
      <td>{videojuego.precio.toFixed(2)}</td>
      <td>{videojuego.idiomas.join(", ")}</td>
      <td>{videojuego.plataformas}</td>
      <td>{videojuego.descatalogado ? "Sí" : "No"}</td>
      <td>
        <Boton onClick={() => onEditar(videojuego.id)}>Editar</Boton>{" "}
        <Boton onClick={() => onBorrar(videojuego.id)}>Borrar</Boton>
      </td>
    </tr>
  );
}
