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

type VideojuegoFormValores = {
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

type CampoFormulario = keyof VideojuegoFormValores;
type ErroresForm = Partial<Record<CampoFormulario, string>>;

export function VideojuegoForm({
  inicial = {},
  guardando = false,
  onGuardar,
  onCancelar,
}: VideojuegoFormProps) {
  const [valores, setValores] = useState<VideojuegoFormValores>(() => ({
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
  const [errores, setErrores] = useState<ErroresForm>({});

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setValores((v) => ({ ...v, [name]: value }));
  }

  function handleCheckboxChange(
    campo: "generos" | "idiomas",
    opcion: string,
    checked: boolean,
  ) {
    setValores((v) => ({
      ...v,
      [campo]: checked ? [...v[campo], opcion] : v[campo].filter((valor) => valor !== opcion),
    }));
  }

  function validar(v: VideojuegoFormValores): ErroresForm {
    const nuevosErrores: ErroresForm = {};
    if (!v.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio";
    const anio = Number(v.anioLanzamiento);
    if (!v.anioLanzamiento.trim() || Number.isNaN(anio) || anio < 1888) {
      nuevosErrores.anioLanzamiento = "Año de lanzamiento no válido";
    }
    if (v.generos.length === 0) nuevosErrores.generos = "Selecciona al menos un género";
    const jugadores = Number(v.numeroJugadores);
    if (!v.numeroJugadores.trim() || !Number.isInteger(jugadores) || jugadores < 1) {
      nuevosErrores.numeroJugadores = "Indica un número de jugadores válido";
    }
    if (!v.desarrolladora.trim()) nuevosErrores.desarrolladora = "La desarrolladora es obligatoria";
    const precio = Number(v.precio);
    if (!v.precio.trim() || !Number.isFinite(precio) || precio < 0) {
      nuevosErrores.precio = "Indica un precio válido";
    }
    if (v.idiomas.length === 0) nuevosErrores.idiomas = "Selecciona al menos un idioma";
    return nuevosErrores;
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

    setValores({
      nombre: "",
      anioLanzamiento: "",
      generos: [],
      numeroJugadores: "",
      desarrolladora: "",
      precio: "",
      idiomas: [],
      plataformas: "PC y Consolas",
      descatalogado: false,
    });
    setErrores({});
  }

  return (
    <form onSubmit={enviar}>
      <label>
        Nombre del videojuego
        <input name="nombre" type="text" value={valores.nombre} onChange={handleChange} />
      </label>
      {errores.nombre && <p>{errores.nombre}</p>}

      <label>
        Año de lanzamiento
        <input
          name="anioLanzamiento"
          type="number"
          value={valores.anioLanzamiento}
          onChange={handleChange}
        />
      </label>
      {errores.anioLanzamiento && <p>{errores.anioLanzamiento}</p>}

      <fieldset>
        <legend>Géneros</legend>
        {GENEROS.map((genero) => (
          <label key={genero}>
            <input
              type="checkbox"
              checked={valores.generos.includes(genero)}
              onChange={(e) => handleCheckboxChange("generos", genero, e.target.checked)}
            />
            {genero}
          </label>
        ))}
      </fieldset>
      {errores.generos && <p>{errores.generos}</p>}

      <label>
        Número de jugadores
        <input
          name="numeroJugadores"
          type="number"
          min="1"
          step="1"
          value={valores.numeroJugadores}
          onChange={handleChange}
        />
      </label>
      {errores.numeroJugadores && <p>{errores.numeroJugadores}</p>}

      <label>
        Desarrolladora
        <input
          name="desarrolladora"
          type="text"
          value={valores.desarrolladora}
          onChange={handleChange}
        />
      </label>
      {errores.desarrolladora && <p>{errores.desarrolladora}</p>}

      <label>
        Precio
        <input
          name="precio"
          type="number"
          min="0"
          step="0.01"
          value={valores.precio}
          onChange={handleChange}
        />
      </label>
      {errores.precio && <p>{errores.precio}</p>}

      <fieldset>
        <legend>Idiomas</legend>
        {IDIOMAS.map((idioma) => (
          <label key={idioma}>
            <input
              type="checkbox"
              checked={valores.idiomas.includes(idioma)}
              onChange={(e) => handleCheckboxChange("idiomas", idioma, e.target.checked)}
            />
            {idioma}
          </label>
        ))}
      </fieldset>
      {errores.idiomas && <p>{errores.idiomas}</p>}

      <label>
        Plataformas
        <select name="plataformas" value={valores.plataformas} onChange={handleChange}>
          {PLATAFORMAS.map((plataforma) => (
            <option key={plataforma} value={plataforma}>
              {plataforma}
            </option>
          ))}
        </select>
      </label>

      <label>
        <input
          name="descatalogado"
          type="checkbox"
          checked={valores.descatalogado}
          onChange={(e) => setValores((v) => ({ ...v, descatalogado: e.target.checked }))}
        />
        Descatalogado
      </label>

      <div>
        <Boton type="submit" cargando={guardando}>
          {guardando ? "Guardando…" : "Guardar"}
        </Boton>
        <Boton type="button" onClick={onCancelar} disabled={guardando}>
          Cancelar
        </Boton>
      </div>
    </form>
  );
}
