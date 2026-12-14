"use client";
/*
 * Guardado local tipado.
 * Todo lo que la persona carga se guarda en este dispositivo (localStorage, claves "dulce_...")
 * y cualquier componente que use useStore() se actualiza solo cuando cambia.
 */
import { useCallback, useSyncExternalStore } from "react";
import type {
  Clienta, EstadoCosto, EstadoEquilibrio, EstadoMedida, EstadoMensaje, EstadoPorciones,
  EstadoPromo, Ficha, Pedido, PrecioGuardado, Temporizador,
} from "./tipos";

export interface Esquema {
  tema: "claro" | "oscuro";
  nombre: string;
  moneda: string;
  /** Código ISO de la moneda real (ARS, USD…). Vacío: todavía no la eligió. */
  divisa: string;
  visto: boolean;
  caps: string[];
  hechas: number[];
  favs: number[];
  notas: Record<string, string>;
  checks: Record<string, number[]>;
  textos: Record<string, string>;
  quiz: Record<string, { r: Record<string, number> }>;
  pasos: Record<string, number>;
  vueltas: Record<string, number>;
  timer: Temporizador | null;
  calc: EstadoCosto | null;
  precios: Record<string, PrecioGuardado>;
  fichas: Ficha[];
  equil: EstadoEquilibrio;
  porc: EstadoPorciones;
  promo: EstadoPromo;
  medida: EstadoMedida;
  msj: EstadoMensaje;
  pedidos: Pedido[];
  clientes: Clienta[];
}

/** Valores iniciales (referencias fijas: nunca se modifican) */
export const DEF: Esquema = {
  tema: "claro",
  nombre: "",
  moneda: "$",
  divisa: "",
  visto: false,
  caps: [],
  hechas: [],
  favs: [],
  notas: {},
  checks: {},
  textos: {},
  quiz: {},
  pasos: {},
  vueltas: {},
  timer: null,
  calc: null,
  precios: {},
  fichas: [],
  equil: { fijos: "", gan: "", porTanda: "", meta: "" },
  porc: { receta: 51, modo: "porciones", cant: "16", envMl: "500", maquina: "" },
  promo: { precio: "", costo: "", desc: "10", combN: "3", combP: "", sellos: "5" },
  medida: { cant: "1", med: "taza", ing: "azucar" },
  msj: { sabores: [], tam: "Potes de ½ y 1 litro", dia: "viernes", cierre: "el jueves a las 20 h" },
  pedidos: [],
  clientes: [],
};

export const PREFIJO = "dulce_";
type Clave = keyof Esquema;
const cache = new Map<Clave, unknown>();
/* Cada clave tiene sus propios oyentes: tildar una casilla no despierta a la calculadora */
const oyentes = new Map<Clave, Set<() => void>>();
const suscriptores = new Map<Clave, (f: () => void) => () => void>();

/*
 * Escritura diferida: la pantalla se actualiza al instante y el guardado en el dispositivo
 * se hace un momento después, todo junto (escribir en cada tecla traba en celulares lentos).
 * Si la persona cierra o cambia de app, se guarda en ese mismo momento.
 */
const pendientes = new Set<Clave>();
let espera: number | undefined;

function persistir() {
  if (espera !== undefined) window.clearTimeout(espera);
  espera = undefined;
  pendientes.forEach((k) => {
    if (!cache.has(k)) return;
    try {
      window.localStorage.setItem(PREFIJO + k, JSON.stringify(cache.get(k)));
    } catch {
      /* sin espacio o modo privado: sigue funcionando en memoria */
    }
  });
  pendientes.clear();
}

function avisar(k: Clave) {
  oyentes.get(k)?.forEach((f) => f());
}

function avisarTodos() {
  cache.clear();
  oyentes.forEach((grupo) => grupo.forEach((f) => f()));
}

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", persistir);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") persistir();
  });
  // Otra pestaña cambió algo: guardar lo propio y releer
  window.addEventListener("storage", (e) => {
    if (!e.key || e.key.startsWith(PREFIJO)) {
      persistir();
      avisarTodos();
    }
  });
}

function crudo(k: string): unknown {
  try {
    const v = window.localStorage.getItem(PREFIJO + k);
    return v === null ? undefined : JSON.parse(v);
  } catch {
    return undefined;
  }
}

/** Lee un valor guardado (en el servidor devuelve el valor inicial). */
export function leer<K extends Clave>(k: K): Esquema[K] {
  if (typeof window === "undefined") return DEF[k];
  if (!cache.has(k)) {
    const v = crudo(k);
    cache.set(k, v === undefined ? DEF[k] : v);
  }
  return cache.get(k) as Esquema[K];
}

/** Guarda un valor y avisa a los componentes que usan esa clave. */
export function guardar<K extends Clave>(k: K, v: Esquema[K]): void {
  cache.set(k, v);
  pendientes.add(k);
  if (espera === undefined) espera = window.setTimeout(persistir, 300);
  avisar(k);
}

function suscriptor(k: Clave) {
  let s = suscriptores.get(k);
  if (!s) {
    s = (f: () => void) => {
      let grupo = oyentes.get(k);
      if (!grupo) oyentes.set(k, (grupo = new Set()));
      grupo.add(f);
      return () => {
        grupo.delete(f);
      };
    };
    suscriptores.set(k, s);
  }
  return s;
}

type Actualizador<T> = T | ((anterior: T) => T);

/** Hook: lee y guarda una clave. Se usa como useState, pero queda guardado. */
export function useStore<K extends Clave>(k: K): [Esquema[K], (v: Actualizador<Esquema[K]>) => void] {
  const valor = useSyncExternalStore(suscriptor(k), () => leer(k), () => DEF[k]);
  const set = useCallback(
    (v: Actualizador<Esquema[K]>) => {
      const nuevo = typeof v === "function" ? (v as (a: Esquema[K]) => Esquema[K])(leer(k)) : v;
      guardar(k, nuevo);
    },
    [k],
  );
  return [valor, set];
}

/* ---------- Copia de seguridad ---------- */
export function exportarTodo(): Record<string, string> {
  persistir();
  const datos: Record<string, string> = {};
  for (let i = 0; i < window.localStorage.length; i++) {
    const k = window.localStorage.key(i);
    if (k && k.startsWith(PREFIJO)) datos[k] = window.localStorage.getItem(k) ?? "";
  }
  return datos;
}

export function importarTodo(datos: Record<string, string>): void {
  pendientes.clear();
  Object.entries(datos).forEach(([k, v]) => {
    if (k.startsWith(PREFIJO)) window.localStorage.setItem(k, v);
  });
  avisarTodos();
}

export function borrarTodo(): void {
  pendientes.clear();
  Object.keys(window.localStorage)
    .filter((k) => k.startsWith(PREFIJO))
    .forEach((k) => window.localStorage.removeItem(k));
  avisarTodos();
}
