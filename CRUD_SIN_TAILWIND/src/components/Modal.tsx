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
    <div>
      {/* overlayRef (§15.5): solo se cierra si el clic cae sobre el overlay, no sobre el panel */}
      <div
        ref={overlayRef}
        onClick={(e) => {
          if (e.target === overlayRef.current) onCerrar();
        }}
      />
      <div>
        <div>
          <h2>{titulo}</h2>
          <button type="button" onClick={onCerrar} aria-label="Cerrar">
            X
          </button>
        </div>
        {/* JMM - Fin Nuevo con respecto a 15 ----------------------------------------------------*/}
        {children}
      </div>
    </div>
  );
}
