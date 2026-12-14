import { useEffect, useMemo, useRef, useState } from "react";
import { Buscador } from "./components/Buscador.tsx";
import { Boton } from "./components/Boton.tsx";
import { Modal } from "./components/Modal.tsx";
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
    const [enEdicion, setEnEdicion] = useState<Videojuego | null>(null);
    const [vista, setVista] = useState<"tabla" | "tarjetas">("tabla");
    const [exito, setExito] = useState<string | null>(null);
    const [borrando, setBorrando] = useState<Videojuego | null>(null);
    const [procesandoBorrado, setProcesandoBorrado] = useState(false);


    useEffect(() => {
      const controller = new AbortController();

      async function cargar() {
        setCargando(true);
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
        setExito(enEdicion ? "Videojuego actualizado correctamente." : "Videojuego creado correctamente.");
        setRecargar((n) => n + 1);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setGuardando(false);
      }
    };

    const confirmarBorrado = async () => {
      if (!borrando) return;
      setProcesandoBorrado(true);
      setError(null);
      try {
        await api.eliminar(borrando.id);
        setExito("Videojuego eliminado correctamente.");
        setBorrando(null);
        setRecargar((n) => n + 1);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setProcesandoBorrado(false);
      }
    };

    return (
      <div className="min-h-screen bg-[#F1F4FA]">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <a href="#" className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155E8]" aria-label="Ir al catálogo">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#080D35] text-sm font-black tracking-wider text-white">HB</span>
              <div>
                <p className="text-lg font-black text-[#080D35]">HEAD Buke</p>
                <p className="text-xs font-medium text-[#64748B]">Catálogo de videojuegos</p>
              </div>
            </a>
            <nav aria-label="Navegación principal" className="hidden sm:block">
              <a href="#catalogo" className="rounded-md px-3 py-2 text-sm font-bold text-[#192CA5] underline decoration-2 underline-offset-8">Catálogo</a>
            </nav>
          </div>
        </header>

        <main id="catalogo" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <section aria-labelledby="titulo-catalogo">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-1 text-sm font-bold uppercase tracking-widest text-[#3155E8]">Colección</p>
                <h1 id="titulo-catalogo" className="text-3xl font-black tracking-tight text-[#080D35]">Tienda de videojuegos</h1>
              </div>
              <Boton variante="primario" onClick={abrirCrear}>
                <span aria-hidden="true">＋</span> Nuevo videojuego
              </Boton>
            </div>

            <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="grid gap-4 md:grid-cols-[minmax(240px,1fr)_auto_auto] md:items-end">
                <Buscador onBuscar={setBusqueda} />
                <div className="flex items-end gap-2">
                  <Boton variante={vista === "tabla" ? "primario" : "secundario"} onClick={() => setVista("tabla")} aria-pressed={vista === "tabla"}>Tabla</Boton>
                  <Boton variante={vista === "tarjetas" ? "primario" : "secundario"} onClick={() => setVista("tarjetas")} aria-pressed={vista === "tarjetas"}>Tarjetas</Boton>
                </div>
                <Boton onClick={() => setRecargar((n) => n + 1)} disabled={cargando} cargando={cargando}>
                  Recargar
                </Boton>
              </div>
            </div>

            {exito && (
              <div role="status" className="mb-4 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
                <span>{exito}</span>
                <button type="button" onClick={() => setExito(null)} aria-label="Cerrar mensaje" className="ml-4 rounded px-2 text-lg">×</button>
              </div>
            )}
            {error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">Error: {error}</p>}

            {cargando ? (
              <div role="status" aria-live="polite" className="grid min-h-64 place-items-center rounded-2xl border border-slate-200 bg-white">
                <div className="flex items-center gap-3 text-[#64748B]">
                  <span className="h-6 w-6 animate-spin rounded-full border-2 border-[#3155E8] border-r-transparent" aria-hidden="true" />
                  Cargando videojuegos…
                </div>
              </div>
            ) : visibles.length === 0 ? (
              <div className="grid min-h-64 place-items-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
                <div>
                  <p className="text-lg font-bold text-[#080D35]">No hay resultados</p>
                  <p className="mt-1 text-sm text-[#64748B]">No hay videojuegos que coincidan con «{busqueda}».</p>
                </div>
              </div>
            ) : vista === "tabla" ? (
              <VideojuegoTable videojuegos={visibles} onEditar={abrirEditar} onBorrar={setBorrando} />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibles.map((videojuego) => (
                  <VideojuegoCard key={videojuego.id} videojuego={videojuego} onEditar={abrirEditar} onBorrar={setBorrando} />
                ))}
              </div>
            )}
          </section>
        </main>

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

        <Modal abierto={borrando !== null} titulo="Confirmar eliminación" onCerrar={() => setBorrando(null)}>
          <div className="p-5 sm:p-6">
            <p className="text-[#64748B]">¿Seguro que quieres eliminar <strong className="text-[#080D35]">{borrando?.nombre}</strong>? Esta acción no se puede deshacer.</p>
            <div className="mt-6 flex justify-end gap-3">
              <Boton onClick={() => setBorrando(null)} disabled={procesandoBorrado}>Cancelar</Boton>
              <Boton variante="peligro" cargando={procesandoBorrado} onClick={confirmarBorrado}>
                Eliminar
              </Boton>
            </div>
          </div>
        </Modal>

        <footer className="mt-10 border-t border-slate-200 bg-white py-6">
          <p className="mx-auto max-w-7xl px-4 text-center text-sm text-[#64748B] sm:px-6 lg:px-8">HEAD Buke · Catálogo de videojuegos</p>
        </footer>
      </div>
    );
  }

export default App;
