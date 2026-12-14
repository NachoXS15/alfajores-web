/*
 * Clases de Tailwind reutilizables.
 * Sirven tanto para <button> como para <Link>, así un enlace se ve igual que un botón.
 * Todos los botones miden 48 px de alto como mínimo (blindaje para celulares).
 */
import { cx } from "@dulce/lib/cx";

type Variante = "primario" | "sec" | "linea" | "peligro";

const VARIANTES: Record<Variante, string> = {
  primario: "bg-acento text-white hover:bg-acento-hover",
  sec: "bg-principal text-tinta hover:bg-principal-2",
  linea: "bg-transparent text-acento-txt shadow-[inset_0_0_0_1.5px_currentColor] hover:bg-acento-suave",
  peligro: "bg-alerta text-white hover:brightness-95 dark:text-[#2a1414]",
};

/** Botón con forma de píldora */
export const boton = ({ v = "primario", chico = false, ancho = false }: { v?: Variante; chico?: boolean; ancho?: boolean } = {}) =>
  cx(
    "inline-flex min-h-12 select-none items-center justify-center gap-2 rounded-pill font-semibold no-underline",
    "transition-[background-color,scale] duration-150 active:scale-[.98] [&_svg]:size-5 [&_svg]:shrink-0",
    chico ? "px-[1.05rem] py-[.55rem] text-[.92rem]" : "px-[1.4rem] py-[.7rem] text-base",
    VARIANTES[v],
    ancho && "w-full",
  );

/** Botón redondo con solo un ícono */
export const botonIcono = (peligro = false) =>
  cx(
    "inline-grid size-12 flex-none place-items-center rounded-pill transition-colors duration-150 [&_svg]:size-[22px]",
    peligro ? "bg-alerta-suave text-alerta" : "bg-principal text-tinta hover:bg-principal-2",
  );

/** Fila de botones */
export const filaBotones = "flex flex-wrap gap-[.6rem]";

/** Chip de filtro o pestaña */
export const chip = (activo = false) =>
  cx(
    "inline-flex min-h-12 flex-none items-center whitespace-nowrap rounded-pill border-[1.5px] px-4 py-[.45rem] text-[.9rem] font-medium no-underline transition-colors duration-150",
    activo ? "border-acento bg-acento text-white" : "border-principal-2 bg-superficie text-tinta",
  );

/** Fila de chips que se desliza de costado */
export const filaChips = "sin-barra -mx-[.1rem] mb-[.6rem] flex gap-2 overflow-x-auto px-[.1rem] pt-[.1rem] pb-[.6rem]";

/** Botón de estado en pedidos y clientas (entregado, pagado…) */
export const toggle = (on = false) =>
  cx(
    "inline-flex min-h-12 items-center gap-[.35rem] rounded-pill border-[1.5px] px-[.9rem] py-[.4rem] text-[.88rem] font-medium no-underline transition-colors duration-150 [&_svg]:size-[18px]",
    on ? "border-exito bg-exito-suave text-exito" : "border-principal-2 bg-superficie text-tinta",
  );

/** Opción de quiz, test o selector */
export const opcion = (estado?: "ok" | "mal" | "elegida") =>
  cx(
    "min-h-12 rounded-pill border-[1.5px] px-[1.1rem] py-2 text-left font-medium transition-colors duration-150",
    estado === "ok" && "border-exito bg-exito-suave text-exito",
    estado === "mal" && "border-alerta bg-alerta-suave text-alerta",
    estado === "elegida" && "border-acento bg-acento text-white",
    !estado && "border-principal-2 bg-superficie hover:border-acento-txt",
  );

/** Tarjetas */
export const tarjeta = "mb-4 rounded-tarjeta border border-linea bg-superficie px-[1.15rem] py-5 shadow-[var(--sombra)] [&>:last-child]:mb-0";
export const tarjetaSuave = "mb-4 rounded-tarjeta bg-acento-suave px-[1.15rem] py-5 [&>:last-child]:mb-0";

/** Títulos y textos */
export const ceja =
  "mb-2 inline-flex items-center gap-[.55rem] text-[.78rem] font-semibold uppercase tracking-[.18em] text-acento-txt before:h-[2.5px] before:w-[22px] before:rounded-[3px] before:bg-acento-txt before:content-['']";
export const h2 = "mb-[.8rem] text-[1.75rem] font-bold";
export const h3 = "mb-[.4rem] font-texto text-[1.02rem] font-semibold";
export const chico = "text-[.88rem]";
export const chicoSuave = "text-[.88rem] text-suave";
export const numGrande = "font-titulo text-[2rem] font-bold text-acento-txt";
export const miniTitulo = "mb-[.35rem] font-texto text-[.8rem] font-bold uppercase tracking-[.14em] text-acento-txt";

/** Etiquetas chiquitas */
export const etq = (tono?: "acento" | "ok" | "alerta") =>
  cx(
    "inline-flex items-center gap-[.3rem] rounded-pill px-[.65rem] py-[.18rem] text-[.78rem] font-medium",
    !tono && "bg-principal text-tinta",
    tono === "acento" && "bg-acento-suave text-acento-txt",
    tono === "ok" && "bg-exito-suave text-exito",
    tono === "alerta" && "bg-alerta-suave text-alerta",
  );

/** Grillas */
export const grilla2 = "grid gap-4 sm:grid-cols-2";
export const grilla3 = "grid gap-4 sm:grid-cols-2 xl:grid-cols-3";
export const fila2 = "grid grid-cols-2 gap-3";
export const fila3 = "grid grid-cols-3 gap-[.6rem]";
export const gridRes = (cuatro = false) => cx("grid grid-cols-2 gap-3", cuatro && "md:grid-cols-4");

/** Formularios */
export const entrada =
  "w-full min-h-12 rounded-[14px] border-[1.5px] border-linea bg-fondo px-[.85rem] py-[.6rem] text-tinta transition-colors duration-150 placeholder:text-suave/70 focus:border-acento-txt focus:outline-none";
export const etiqueta = "text-[.85rem] font-semibold text-suave";
export const ayuda = "text-[.8rem] text-suave";

/** Tablas */
export const tablaEnv = "-mx-[.2rem] overflow-x-auto";
export const tabla =
  "w-full border-collapse text-[.92rem] [&_th]:border-b-[1.5px] [&_th]:border-linea [&_th]:px-[.6rem] [&_th]:py-[.55rem] [&_th]:text-left [&_th]:text-[.76rem] [&_th]:font-semibold [&_th]:uppercase [&_th]:tracking-[.06em] [&_th]:text-suave [&_td]:border-b [&_td]:border-linea [&_td]:p-[.6rem] [&_td]:align-top";
export const num = "text-right! tabular-nums whitespace-nowrap";

/** Fila con título a la izquierda y algo a la derecha */
export const cont = "mb-[.7rem] flex items-center justify-between gap-4";

/** Caja interna (pasos, resultados del selector) */
export const cajaPaso = "my-[.6rem] rounded-2xl border border-linea bg-fondo p-4";
