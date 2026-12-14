import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "@dulce/lib/cx";
import { ayuda as claseAyuda, entrada, etiqueta as claseEtiqueta } from "./estilos";

/** Campo con su etiqueta arriba y una ayuda opcional abajo */
export function Campo({ etiqueta, htmlFor, ayuda, className, children }: { etiqueta: ReactNode; htmlFor?: string; ayuda?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <div className={cx("mb-[.9rem] flex flex-col gap-[.3rem]", className)}>
      <label htmlFor={htmlFor} className={claseEtiqueta}>
        {etiqueta}
      </label>
      {children}
      {ayuda && <small className={claseAyuda}>{ayuda}</small>}
    </div>
  );
}

export function Entrada({ className, ...props }: ComponentProps<"input">) {
  return <input {...props} className={cx(entrada, className)} />;
}

export function AreaTexto({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea {...props} className={cx(entrada, "min-h-[110px]! resize-y leading-normal", className)} />;
}

/** Lista desplegable con flecha de Lucide */
export function Selector({ className, envoltura, children, ...props }: ComponentProps<"select"> & { envoltura?: string }) {
  return (
    <div className={cx("relative", envoltura)}>
      <select {...props} className={cx(entrada, "appearance-none pr-9", className)}>
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-[18px] -translate-y-1/2 text-suave" />
    </div>
  );
}

/** Campo con el símbolo de moneda adelante */
export function CampoPlata({ id, valor, onCambio, moneda, placeholder, ...resto }: { id?: string; valor: string; onCambio: (v: string) => void; moneda: string; placeholder?: string; "aria-label"?: string }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute top-1/2 left-[.85rem] -translate-y-1/2 font-semibold text-suave">{moneda}</span>
      <Entrada id={id} inputMode="decimal" value={valor} placeholder={placeholder} onChange={(e) => onCambio(e.target.value)} className="pl-8" {...resto} />
    </div>
  );
}
