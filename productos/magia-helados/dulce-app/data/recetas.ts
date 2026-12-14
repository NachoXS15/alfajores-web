/*
 * Las 60 recetas del libro "La magia de los helados".
 * Solo se leen en el servidor: cada pantalla recibe la parte que necesita
 * (el recetario, el índice; la calculadora, los ingredientes para costear; etc.).
 */
import "server-only";
import { normal } from "@dulce/lib/formato";
import type { Receta, RecetaCosteo, RecetaIndice, RecetaSugerida, RecetaTitulo } from "@dulce/lib/tipos";
import datos from "./recetas.json";

export const RECETAS = datos as unknown as Receta[];

export const receta = (n: number): Receta | undefined => RECETAS.find((r) => r.n === n);

/** Para elegir una receta en una lista (y saber sus alérgenos) */
export const recetasTitulos = (): RecetaTitulo[] => RECETAS.map(({ n, t, m, al }) => ({ n, t, m, al }));

/** Para la calculadora: rendimiento e ingredientes con cantidades */
export const recetasCosteo = (): RecetaCosteo[] => RECETAS.map(({ n, t, m, al, L, P, c }) => ({ n, t, m, al, L, P, c }));

/** Para el recetario: tarjeta + texto de búsqueda ya normalizado */
export const recetasIndice = (): RecetaIndice[] =>
  RECETAS.map((r) => ({
    n: r.n, t: r.t, d: r.d, m: r.m, dif: r.dif, al: r.al, rinde: r.rinde[0],
    q: normal(`${r.t} ${r.d} ${r.ing.join(" ")} ${r.n}`),
  }));

/** Para la receta sugerida del inicio */
export const recetasSugeridas = (): RecetaSugerida[] => RECETAS.map(({ n, t, d, m }) => ({ n, t, d, m }));
