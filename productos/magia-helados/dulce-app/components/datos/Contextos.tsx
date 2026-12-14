"use client";
/*
 * Datos que llegan del servidor ya recortados.
 * - Índice de capítulos: lo usa el menú, el avance y el inicio (sin el contenido de cada capítulo).
 * - Recetas: cada sección recibe solo la parte que necesita (títulos, o ingredientes para costear).
 */
import { createContext, useContext, type ReactNode } from "react";
import type { CapIndice, RecetaCosteo, RecetaTitulo } from "@dulce/lib/tipos";

const Capitulos = createContext<CapIndice[]>([]);
const Recetas = createContext<RecetaTitulo[]>([]);

export function ProveedorCapitulos({ capitulos, children }: { capitulos: CapIndice[]; children: ReactNode }) {
  return <Capitulos.Provider value={capitulos}>{children}</Capitulos.Provider>;
}

export function ProveedorRecetas({ recetas, children }: { recetas: RecetaTitulo[]; children: ReactNode }) {
  return <Recetas.Provider value={recetas}>{children}</Recetas.Provider>;
}

export const useCapitulos = () => useContext(Capitulos);

/** Títulos de las recetas (en cualquier sección que los reciba) */
export const useRecetas = () => useContext(Recetas);

/** Recetas con ingredientes para costear (solo dentro de la calculadora) */
export const useRecetasCosteo = () => useContext(Recetas) as RecetaCosteo[];
