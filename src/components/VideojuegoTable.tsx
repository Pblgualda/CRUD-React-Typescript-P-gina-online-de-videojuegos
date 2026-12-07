import type { Videojuego } from "../tipos.ts";
import { VideojuegoRow } from "./VideojuegoRow.tsx";

interface VideojuegoTableProps {
  videojuegos: Videojuego[];
  onEditar: (videojuego: Videojuego) => void;
  onBorrar: (id: number) => void;
}

export function VideojuegoTable({ videojuegos, onEditar, onBorrar }: VideojuegoTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Nombre</th>
          <th>Año de lanzamiento</th>
          <th>Géneros</th>
          <th>Número de jugadores</th>
          <th>Desarrolladora</th>
          <th>Precio</th>
          <th>Idiomas</th>
          <th>Plataformas</th>
          <th>Descatalogado</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {videojuegos.map((videojuego, indice) => (
          <VideojuegoRow
            key={videojuego.id}
            videojuego={videojuego}
            indice={indice}
            onEditar={() => onEditar(videojuego)}
            onBorrar={onBorrar}
          />
        ))}
      </tbody>
    </table>
  );
}
