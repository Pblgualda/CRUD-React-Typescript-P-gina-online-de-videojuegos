import { useEffect, useMemo, useRef, useState } from "react";

//JMM - Inicio Nuevo con respecto a 15--------------------------------------
import { Buscador } from "./components/Buscador.tsx";
import { Boton } from "./components/Boton.tsx";
import { Modal } from "./components/Modal.tsx"; //Incluye cambios
import { VideojuegoCard } from "./components/VideojuegoCard.tsx";
import { VideojuegoForm } from "./components/VideojuegoForm.tsx";
import { VideojuegoTable } from "./components/VideojuegoTable.tsx";

import { api } from "./api.ts";
import type { Videojuego, NuevoVideojuego } from "./tipos.ts";

  function App() {
    const [videojuegos, setVideojuegos] = useState<Videojuego[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [recargar, setRecargar] = useState(0);

    const [busqueda, setBusqueda] = useState("");
    const [busquedaDebounced, setBusquedaDebounced] = useState<string>(
      () => localStorage.getItem("busquedaVideojuegos") ?? ""
    );
    const timerRef = useRef<number | null>(null);

    const [modalAbierto, setModalAbierto] = useState(false);
    const [guardando, setGuardando] = useState(false);
    const [enEdicion, setEnEdicion] = useState<Videojuego | null>(null); // null = crear

    //JMM - Inicio Nuevo con respecto a 15--------------------------------------------------
    // Vista del listado: "tabla" (por defecto) o "tarjetas"
    const [vista, setVista] = useState<"tabla" | "tarjetas">("tabla");
    //JMM - Fin Nuevo con respecto a 15--------------------------------------------------


    useEffect(() => {
      const controller = new AbortController();

      async function cargar() {
         //JMM - Inicio Nuevo con respecto a 15--------------------------------------------------
        setCargando(true);
         //JMM - Inicio Nuevo con respecto a 15--------------------------------------------------
        setError(null);
        try {
          const datos = await api.listar(controller.signal);
          setVideojuegos(datos);
        } catch (err) {
          if (err instanceof Error && err.name !== "AbortError") {
            setError(err.message);
          }
        } finally {
          setCargando(false);
        }
      }

      void cargar();
      return () => controller.abort();
    }, [recargar]);

    useEffect(() => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setBusquedaDebounced(busqueda), 300);
      return () => {
        if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      };
    }, [busqueda]);

    useEffect(() => {
      localStorage.setItem("busquedaVideojuegos", busquedaDebounced);
    }, [busquedaDebounced]);

    //JMM - Inicio Nuevo con respecto a 15--------------------------------------------------
    const visibles = useMemo(() =>
        videojuegos.filter((p) => {
          const texto = busquedaDebounced.toLowerCase();
          return p.nombre.toLowerCase().includes(texto) || p.generos.some((genero) => genero.toLowerCase().includes(texto));
        }),
      [videojuegos, busquedaDebounced]
    );

    const abrirCrear = () => {
      setEnEdicion(null);
      setModalAbierto(true);
    };
    const abrirEditar = (videojuego: Videojuego) => {
      setEnEdicion(videojuego);
      setModalAbierto(true);
    };
    const cerrarModal = () => {
      setModalAbierto(false);
      setEnEdicion(null);
    };
    const guardar = async (datos: NuevoVideojuego) => {
      setGuardando(true);
      setError(null);
      try {
        if (enEdicion) {
          await api.actualizar(enEdicion.id, datos);
        } else {
          await api.crear(datos);
        }
        cerrarModal();
        setRecargar((n) => n + 1);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setGuardando(false);
      }
    };

    const borrar = async (id: number) => {
      setError(null);
      try {
        await api.eliminar(id);
        setRecargar((n) => n + 1);
      } catch (err) {
        setError((err as Error).message);
      }
    };

    return (
      <main>
        <h1>Tienda de videojuegos</h1>
        <div>
          {/* JMM - Inicio Nuevo con respecto a 15 ------------------------------------------
          -Al Buscador se le pasa setBusqueda
          -Los Botones se instancian con tipo, icono y función.
          */}
          <Buscador onBuscar={setBusqueda} />
          <Boton onClick={abrirCrear}>
            Nuevo videojuego
          </Boton>
          <Boton onClick={() => setRecargar((n) => n+1)} disabled={cargando}>
            Recargar
          </Boton>
          <Boton onClick={() => setVista("tabla")}>
            Tabla
          </Boton>
          <Boton onClick={() => setVista("tarjetas")}>
            Tarjetas
          </Boton>
          {/* JMM - Fin Nuevo con respecto a 15 ------------------------------------------------*/}
        </div>

        {error && <p>Error: {error}</p>}

        {/* JMM - Inicio Nuevo con respecto a 15 --------------------------------------------------*/}
        {!cargando && (
          visibles.length === 0 ? (
            <p>No hay videojuegos que coincidan con «{busqueda}».</p>
          ) : vista === "tabla" ? (
            <VideojuegoTable videojuegos={visibles} onEditar={abrirEditar} onBorrar={borrar} />
          ) : (
            <div>
              {visibles.map((videojuego) => (
                <VideojuegoCard
                  key={videojuego.id}
                  videojuego={videojuego}
                  onEditar={abrirEditar}
                  onBorrar={borrar}
                />
              ))}
            </div>
          )
        )}
        {/* JMM - Fin Nuevo con respecto a 15 --------------------------------------------------------*/}

        <Modal
          abierto={modalAbierto}
          titulo={enEdicion ? "Editar videojuego" : "Nuevo videojuego"}
          onCerrar={cerrarModal}
        >
          <VideojuegoForm
            // key={enEdicion?.id ?? "nueva"}. Es la versión anterior era vital, 
            // ahora no porque al estar en otro componente sea actualiza de distinta forma
            inicial={enEdicion ?? undefined}
            guardando={guardando}
            onGuardar={guardar}
            onCancelar={cerrarModal}
          />
        </Modal>
      </main>
    );
  }

export default App;
