import type { Videojuego } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface VideojuegoRowProps {
  videojuego: Videojuego;
  indice: number;
  onEditar: (videojuego: Videojuego) => void;
  onBorrar: (videojuego: Videojuego) => void;
}

export function VideojuegoRow({ videojuego, indice, onEditar, onBorrar }: VideojuegoRowProps) {
  return (
    <tr className="border-b border-slate-100 transition hover:bg-[#F8FAFF]">
      <td className="px-4 py-4 text-sm text-[#64748B]">{indice + 1}</td>
      <td className="px-4 py-4 text-sm font-bold text-[#080D35]">{videojuego.nombre}</td>
      <td className="px-4 py-4 text-sm text-[#64748B]">{videojuego.anioLanzamiento}</td>
      <td className="px-4 py-4">
        <div className="flex max-w-48 flex-wrap gap-1">
          {videojuego.generos.map((genero) => (
            <span key={genero} className="rounded-full bg-[#EEF2FF] px-2 py-0.5 text-xs font-semibold text-[#192CA5]">{genero}</span>
          ))}
        </div>
      </td>
      <td className="px-4 py-4 text-sm text-[#64748B]">{videojuego.numeroJugadores}</td>
      <td className="px-4 py-4 text-sm text-[#64748B]">{videojuego.desarrolladora}</td>
      <td className="px-4 py-4 text-sm font-bold text-[#192CA5]">{videojuego.precio.toFixed(2)} €</td>
      <td className="max-w-44 px-4 py-4 text-sm text-[#64748B]">{videojuego.idiomas.join(", ")}</td>
      <td className="px-4 py-4 text-sm text-[#64748B]">{videojuego.plataformas}</td>
      <td className="px-4 py-4">
        {videojuego.descatalogado
          ? <span className="rounded-full bg-red-50 px-2 py-1 text-xs font-bold text-red-700">Sí</span>
          : <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">No</span>}
      </td>
      <td className="px-4 py-4">
        <div className="flex gap-2">
          <Boton variante="editar" onClick={() => onEditar(videojuego)}>Editar</Boton>
          <Boton variante="peligro" onClick={() => onBorrar(videojuego)}>Eliminar</Boton>
        </div>
      </td>
    </tr>
  );
}
