//JMM - Inicio Nuevo con respecto a 15
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  cargando?: boolean;
}

export function Boton({ children, cargando = false, disabled, type = "button", ...props }: BotonProps) {
  return (
    <button
      type={type}
      disabled={disabled || cargando}
      {...props}
    >
      {cargando ? "Cargando…" : null}
      {children}
    </button>
  );
}

//JMM - Fin Nuevo con respecto a 15
