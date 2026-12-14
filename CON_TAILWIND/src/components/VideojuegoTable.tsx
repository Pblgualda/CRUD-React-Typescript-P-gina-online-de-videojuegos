import type { Videojuego } from "../tipos.ts";
import { VideojuegoRow } from "./VideojuegoRow.tsx";

interface VideojuegoTableProps {
  videojuegos: Videojuego[];
  onEditar: (videojuego: Videojuego) => void;
  onBorrar: (videojuego: Videojuego) => void;
}

export function VideojuegoTable({ videojuegos, onEditar, onBorrar }: VideojuegoTableProps) {
  return (
  <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
    <table className="w-full min-w-[1180px] border-collapse">
      <thead className="bg-[#080D35] text-left">
        <tr>
          {["#", "Nombre", "Año", "Géneros", "Jugadores", "Desarrolladora", "Precio", "Idiomas", "Plataformas", "Estado", "Acciones"].map((titulo) => (
            <th key={titulo} scope="col" className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-white">{titulo}</th>
          ))}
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
  </div>
  );
}
