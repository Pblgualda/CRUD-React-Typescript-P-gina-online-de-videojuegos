//JMM - Inicio Nuevo con respecto a 15
import { useState } from "react";
import type { ChangeEvent } from "react";

interface BuscadorProps {
  onBuscar: (texto: string) => void;
}

// Buscador con input controlado — §16.1.1
export function Buscador({ onBuscar }: BuscadorProps) {
  const [texto, setTexto] = useState("");

  function alEscribir(e: ChangeEvent<HTMLInputElement>) {
    const valor = e.target.value;
    setTexto(valor);
    onBuscar(valor);
  }

  return (
    <label htmlFor="busqueda-videojuegos" className="relative block w-full">
      <span className="mb-2 block text-sm font-semibold text-[#080D35]">Buscar videojuegos</span>
      <span className="pointer-events-none absolute left-3 top-[42px] text-[#64748B]" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      </span>
      <input
        id="busqueda-videojuegos"
        value={texto}
        onChange={alEscribir}
        placeholder="Nombre o género…"
        className="min-h-11 w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3 text-[#080D35] outline-none transition placeholder:text-slate-400 focus:border-[#3155E8] focus:ring-2 focus:ring-[#3155E8]/20"
      />
    </label>
  );
}

//JMM - Fin Nuevo con respecto a 15
