import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

interface ModalProps {
  abierto: boolean;
  titulo: string;
  onCerrar: () => void;
  children: ReactNode;
}

export function Modal({ abierto, titulo, onCerrar, children }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);

  // Escape (§15.5): cierra el modal; el listener se limpia al desmontar
  useEffect(() => {
    if (!abierto) return;
    function teclaEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onCerrar();
    }
    window.addEventListener("keydown", teclaEsc);
    return () => window.removeEventListener("keydown", teclaEsc);
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080D35]/60 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === overlayRef.current) onCerrar();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        className="max-h-[calc(100vh-2rem)] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
          <h2 id="modal-titulo" className="text-xl font-bold text-[#080D35]">{titulo}</h2>
          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar ventana"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-2xl leading-none text-[#64748B] transition hover:bg-[#F1F4FA] hover:text-[#080D35] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155E8]"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        {/* JMM - Fin Nuevo con respecto a 15 ----------------------------------------------------*/}
        {children}
      </div>
    </div>
  );
}
