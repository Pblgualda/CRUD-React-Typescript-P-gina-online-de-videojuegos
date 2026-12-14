import type { Videojuego } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface VideojuegoCardProps {
  videojuego: Videojuego;
  onEditar: (videojuego: Videojuego) => void;
  onBorrar: (videojuego: Videojuego) => void;
}

export function VideojuegoCard({ videojuego, onEditar, onBorrar }: VideojuegoCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#3155E8]/40 hover:shadow-lg">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#3155E8]">{videojuego.desarrolladora}</p>
          <h3 className="text-xl font-black text-[#080D35]">{videojuego.nombre}</h3>
        </div>
        {videojuego.descatalogado && (
          <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">Descatalogado</span>
        )}
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {videojuego.generos.map((genero) => (
          <span key={genero} className="rounded-full bg-[#EEF2FF] px-2.5 py-1 text-xs font-semibold text-[#192CA5]">{genero}</span>
        ))}
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-100 pt-4 text-sm">
        <div><dt className="text-[#64748B]">Año</dt><dd className="font-semibold text-[#080D35]">{videojuego.anioLanzamiento}</dd></div>
        <div><dt className="text-[#64748B]">Jugadores</dt><dd className="font-semibold text-[#080D35]">{videojuego.numeroJugadores}</dd></div>
        <div><dt className="text-[#64748B]">Plataforma</dt><dd className="font-semibold text-[#080D35]">{videojuego.plataformas}</dd></div>
        <div><dt className="text-[#64748B]">Precio</dt><dd className="font-bold text-[#192CA5]">{videojuego.precio.toFixed(2)} €</dd></div>
      </dl>
      <p className="mt-4 text-sm text-[#64748B]"><span className="font-semibold text-[#080D35]">Idiomas:</span> {videojuego.idiomas.join(", ")}</p>
      <div className="mt-auto flex gap-2 pt-5">
        <Boton variante="editar" onClick={() => onEditar(videojuego)}>Editar</Boton>
        <Boton variante="peligro" onClick={() => onBorrar(videojuego)}>Eliminar</Boton>
      </div>
    </article>
  );
}
