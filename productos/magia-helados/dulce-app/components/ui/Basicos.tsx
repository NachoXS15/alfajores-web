import type { LucideIcon } from "lucide-react";
import { Info } from "lucide-react";
import { Link } from "@dulce/lib/enlaces";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "@dulce/lib/cx";
import { ceja, chip, filaChips, tarjeta, tarjetaSuave } from "./estilos";

/** Encabezado de cada pantalla */
export function Cabeza({ ceja: textoCeja, titulo, bajada, chico }: { ceja: string; titulo: string; bajada?: string; chico?: boolean }) {
  return (
    <div className="mb-[1.4rem]">
      <p className={ceja}>{textoCeja}</p>
      <h1 className={cx("font-bold", chico ? "text-[clamp(2rem,6vw,2.6rem)]" : "text-[clamp(2.1rem,6vw,2.9rem)]")}>{titulo}</h1>
      {bajada && <p className="mt-[.6rem] mb-0 max-w-[62ch] text-[1.05rem] text-suave">{bajada}</p>}
    </div>
  );
}

/**
 * Barra de progreso.
 * Se anima con transform (no con el ancho), que el celular resuelve sin recalcular la página.
 */
export function Barra({ pct, alto, className }: { pct: number; alto?: number; className?: string }) {
  const p = Math.max(0, Math.min(100, pct)) / 100;
  return (
    <div className={cx("h-1.5 flex-1 overflow-hidden rounded-md bg-principal", className)} style={alto ? { height: alto } : undefined}>
      <div
        className="h-full origin-left rounded-md bg-linear-135 from-acento to-acento-claro transition-transform duration-300 ease-salida"
        style={{ transform: `scaleX(${p})` }}
      />
    </div>
  );
}

/** Casilla de resultado */
export function Res({ etiqueta, valor, nota, tipo, id }: { etiqueta: string; valor: ReactNode; nota?: ReactNode; tipo?: "destacado" | "verde" | "rojo" | ""; id?: string }) {
  const destacado = tipo === "destacado";
  return (
    <div id={id} data-res className={cx("rounded-2xl border px-[.9rem] py-[.85rem]", destacado ? "border-acento bg-acento" : "border-linea bg-fondo")}>
      <small className={cx("block text-[.76rem] font-semibold uppercase tracking-[.06em]", destacado ? "text-white" : "text-suave")}>{etiqueta}</small>
      <b
        className={cx(
          "block font-titulo text-[1.75rem] font-bold leading-[1.15] tabular-nums",
          destacado ? "text-white" : tipo === "verde" ? "text-exito" : tipo === "rojo" ? "text-alerta" : "text-tinta",
        )}
      >
        {valor}
      </b>
      {nota != null && nota !== "" && <em className={cx("block text-[.8rem] not-italic", destacado ? "text-white" : "text-suave")}>{nota}</em>}
    </div>
  );
}

/** Aviso con ícono */
export function Aviso({ tipo, icono: Ico = Info, children }: { tipo?: "alerta" | "ok"; icono?: LucideIcon; children: ReactNode }) {
  return (
    <div
      className={cx(
        "my-[.6rem] flex items-start gap-[.6rem] rounded-[14px] px-[.95rem] py-[.8rem] text-[.92rem]",
        !tipo && "bg-acento-suave",
        tipo === "alerta" && "bg-alerta-suave text-alerta",
        tipo === "ok" && "bg-exito-suave text-exito",
      )}
    >
      <Ico className="mt-[.1rem] size-5 shrink-0" aria-hidden />
      <span>{children}</span>
    </div>
  );
}

/** Tarjeta blanca (o suave) */
export function Tarjeta({ suave, className, id, style, children }: { suave?: boolean; className?: string; id?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div id={id} style={style} className={cx(suave ? tarjetaSuave : tarjeta, className)}>
      {children}
    </div>
  );
}

/** Pestañas como enlaces (calculadora y pedidos) */
export function Pestanas({ items, activa }: { items: readonly (readonly [string, string, ...string[]])[]; activa: string }) {
  return (
    <nav className={filaChips} aria-label="Secciones">
      {items.map(([href, txt]) => (
        <Link key={href} href={href} className={chip(activa === href)} aria-current={activa === href ? "page" : undefined}>
          {txt}
        </Link>
      ))}
    </nav>
  );
}

/** Mensaje cuando una lista está vacía */
export function Vacio({ icono: Ico, children }: { icono: LucideIcon; children: ReactNode }) {
  return (
    <div className="px-4 py-8 text-center text-suave">
      <Ico className="mx-auto mb-[.6rem] block size-10 opacity-60" aria-hidden />
      {children}
    </div>
  );
}
