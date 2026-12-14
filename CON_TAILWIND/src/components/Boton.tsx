//JMM - Inicio Nuevo con respecto a 15
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  cargando?: boolean;
  variante?: "primario" | "secundario" | "editar" | "peligro" | "icono";
}

export function Boton({
  children,
  cargando = false,
  disabled,
  type = "button",
  variante = "secundario",
  className = "",
  ...props
}: BotonProps) {
  const estilosBase =
    "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155E8] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";
  const variantes = {
    primario: "bg-[#192CA5] text-white shadow-sm hover:bg-[#3155E8]",
    secundario: "border border-slate-300 bg-white text-[#080D35] hover:border-[#3155E8] hover:bg-[#F1F4FA]",
    editar: "border border-[#3155E8] bg-white text-[#192CA5] hover:bg-[#EEF2FF]",
    peligro: "bg-red-600 text-white shadow-sm hover:bg-red-700",
    icono: "h-10 w-10 shrink-0 px-0 border border-slate-300 bg-white text-[#64748B] hover:border-[#3155E8] hover:text-[#192CA5]",
  };

  return (
    <button
      type={type}
      disabled={disabled || cargando}
      className={`${estilosBase} ${variantes[variante]} ${className}`}
      aria-busy={cargando || undefined}
      {...props}
    >
      {cargando && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden="true" />
      )}
      {children}
    </button>
  );
}

//JMM - Fin Nuevo con respecto a 15
