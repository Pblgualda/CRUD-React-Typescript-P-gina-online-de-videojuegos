import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import type { Videojuego } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface VideojuegoFormProps {
  inicial?: Partial<Videojuego>;
  guardando?: boolean;
  onCancelar: () => void;
  onGuardar: (datos: Omit<Videojuego, "id">) => void;
}

type Valores = {
  nombre: string;
  anioLanzamiento: string;
  generos: string[];
  numeroJugadores: string;
  desarrolladora: string;
  precio: string;
  idiomas: string[];
  plataformas: string;
  descatalogado: boolean;
};

const GENEROS = ["Acción", "Aventura", "Deportes", "Estrategia", "Puzzle", "Rol", "Simulación", "Supervivencia"];
const IDIOMAS = ["Alemán", "Español", "Francés", "Inglés", "Italiano", "Japonés"];
const PLATAFORMAS = ["PC y Consolas", "Solo Consolas", "Solo PC"];
type Campo = keyof Valores;
type Errores = Partial<Record<Campo, string>>;

export function VideojuegoForm({ inicial = {}, guardando = false, onGuardar, onCancelar }: VideojuegoFormProps) {
  const [valores, setValores] = useState<Valores>(() => ({
    nombre: inicial.nombre ?? "",
    anioLanzamiento: String(inicial.anioLanzamiento ?? ""),
    generos: inicial.generos ?? [],
    numeroJugadores: String(inicial.numeroJugadores ?? ""),
    desarrolladora: inicial.desarrolladora ?? "",
    precio: String(inicial.precio ?? ""),
    idiomas: inicial.idiomas ?? [],
    plataformas: inicial.plataformas ?? "PC y Consolas",
    descatalogado: inicial.descatalogado ?? false,
  }));
  const [errores, setErrores] = useState<Errores>({});

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setValores((v) => ({ ...v, [name]: value }));
  }

  function checkbox(campo: "generos" | "idiomas", opcion: string, checked: boolean) {
    setValores((v) => ({ ...v, [campo]: checked ? [...v[campo], opcion] : v[campo].filter((x) => x !== opcion) }));
  }

  function validar(v: Valores): Errores {
    const e: Errores = {};
    if (!v.nombre.trim()) e.nombre = "El nombre es obligatorio";
    const anio = Number(v.anioLanzamiento);
    if (!v.anioLanzamiento.trim() || Number.isNaN(anio) || anio < 1888) e.anioLanzamiento = "Año de lanzamiento no válido";
    if (v.generos.length === 0) e.generos = "Selecciona al menos un género";
    const jugadores = Number(v.numeroJugadores);
    if (!v.numeroJugadores.trim() || !Number.isInteger(jugadores) || jugadores < 1) e.numeroJugadores = "Indica un número de jugadores válido";
    if (!v.desarrolladora.trim()) e.desarrolladora = "La desarrolladora es obligatoria";
    const precio = Number(v.precio);
    if (!v.precio.trim() || !Number.isFinite(precio) || precio < 0) e.precio = "Indica un precio válido";
    if (v.idiomas.length === 0) e.idiomas = "Selecciona al menos un idioma";
    return e;
  }

  function enviar(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validar(valores);
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;
    onGuardar({
      nombre: valores.nombre.trim(),
      anioLanzamiento: Number.parseInt(valores.anioLanzamiento, 10),
      generos: valores.generos,
      numeroJugadores: Number.parseInt(valores.numeroJugadores, 10),
      desarrolladora: valores.desarrolladora.trim(),
      precio: Number.parseFloat(valores.precio),
      idiomas: valores.idiomas,
      plataformas: valores.plataformas,
      descatalogado: valores.descatalogado,
    });
  }

  const inputClass = "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-[#080D35] outline-none transition placeholder:text-slate-400 focus:border-[#3155E8] focus:ring-2 focus:ring-[#3155E8]/20";
  const labelClass = "text-sm font-semibold text-[#080D35]";

  return (
    <form onSubmit={enviar} noValidate className="p-5 sm:p-6">
      {Object.keys(errores).length > 0 && (
        <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          Revisa los campos marcados antes de guardar.
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className={labelClass}>Nombre del videojuego</label>
          <input id="nombre" name="nombre" type="text" value={valores.nombre} onChange={handleChange} className={`${inputClass} mt-2`} aria-invalid={!!errores.nombre} aria-describedby={errores.nombre ? "error-nombre" : undefined} />
          {errores.nombre && <p id="error-nombre" role="alert" className="mt-1.5 text-sm font-medium text-red-600">{errores.nombre}</p>}
        </div>
        <div>
          <label htmlFor="anioLanzamiento" className={labelClass}>Año de lanzamiento</label>
          <input id="anioLanzamiento" name="anioLanzamiento" type="number" value={valores.anioLanzamiento} onChange={handleChange} className={`${inputClass} mt-2`} aria-invalid={!!errores.anioLanzamiento} aria-describedby={errores.anioLanzamiento ? "error-anio" : undefined} />
          {errores.anioLanzamiento && <p id="error-anio" role="alert" className="mt-1.5 text-sm font-medium text-red-600">{errores.anioLanzamiento}</p>}
        </div>
        <div>
          <label htmlFor="numeroJugadores" className={labelClass}>Número de jugadores</label>
          <input id="numeroJugadores" name="numeroJugadores" type="number" min="1" step="1" value={valores.numeroJugadores} onChange={handleChange} className={`${inputClass} mt-2`} aria-invalid={!!errores.numeroJugadores} aria-describedby={errores.numeroJugadores ? "error-jugadores" : undefined} />
          {errores.numeroJugadores && <p id="error-jugadores" role="alert" className="mt-1.5 text-sm font-medium text-red-600">{errores.numeroJugadores}</p>}
        </div>
        <div>
          <label htmlFor="desarrolladora" className={labelClass}>Desarrolladora</label>
          <input id="desarrolladora" name="desarrolladora" type="text" value={valores.desarrolladora} onChange={handleChange} className={`${inputClass} mt-2`} aria-invalid={!!errores.desarrolladora} aria-describedby={errores.desarrolladora ? "error-desarrolladora" : undefined} />
          {errores.desarrolladora && <p id="error-desarrolladora" role="alert" className="mt-1.5 text-sm font-medium text-red-600">{errores.desarrolladora}</p>}
        </div>
        <div>
          <label htmlFor="precio" className={labelClass}>Precio (€)</label>
          <input id="precio" name="precio" type="number" min="0" step="0.01" value={valores.precio} onChange={handleChange} className={`${inputClass} mt-2`} aria-invalid={!!errores.precio} aria-describedby={errores.precio ? "error-precio" : undefined} />
          {errores.precio && <p id="error-precio" role="alert" className="mt-1.5 text-sm font-medium text-red-600">{errores.precio}</p>}
        </div>
        <div>
          <label htmlFor="plataformas" className={labelClass}>Plataformas</label>
          <select id="plataformas" name="plataformas" value={valores.plataformas} onChange={handleChange} className={`${inputClass} mt-2`}>
            {PLATAFORMAS.map((x) => <option key={x} value={x}>{x}</option>)}
          </select>
        </div>
      </div>

      <fieldset className="mt-5 rounded-xl border border-slate-200 p-4">
        <legend className="px-2 text-sm font-bold text-[#080D35]">Géneros</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {GENEROS.map((genero) => (
            <label key={genero} className="flex items-center gap-2 text-sm text-[#64748B]">
              <input type="checkbox" checked={valores.generos.includes(genero)} onChange={(e) => checkbox("generos", genero, e.target.checked)} className="h-4 w-4 accent-[#192CA5]" />
              {genero}
            </label>
          ))}
        </div>
        {errores.generos && <p role="alert" className="mt-2 text-sm font-medium text-red-600">{errores.generos}</p>}
      </fieldset>

      <fieldset className="mt-5 rounded-xl border border-slate-200 p-4">
        <legend className="px-2 text-sm font-bold text-[#080D35]">Idiomas</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {IDIOMAS.map((idioma) => (
            <label key={idioma} className="flex items-center gap-2 text-sm text-[#64748B]">
              <input type="checkbox" checked={valores.idiomas.includes(idioma)} onChange={(e) => checkbox("idiomas", idioma, e.target.checked)} className="h-4 w-4 accent-[#192CA5]" />
              {idioma}
            </label>
          ))}
        </div>
        {errores.idiomas && <p role="alert" className="mt-2 text-sm font-medium text-red-600">{errores.idiomas}</p>}
      </fieldset>

      <label className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#080D35]">
        <input name="descatalogado" type="checkbox" checked={valores.descatalogado} onChange={(e) => setValores((v) => ({ ...v, descatalogado: e.target.checked }))} className="h-4 w-4 accent-[#192CA5]" />
        Descatalogado
      </label>

      <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-5">
        <Boton type="button" onClick={onCancelar} disabled={guardando}>Cancelar</Boton>
        <Boton type="submit" variante="primario" cargando={guardando}>{guardando ? "Guardando…" : "Guardar"}</Boton>
      </div>
    </form>
  );
}
