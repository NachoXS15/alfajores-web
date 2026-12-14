"use client";
import { MODULOS } from "@dulce/data/constantes";
import type { Modulo } from "@dulce/lib/tipos";
import { useRecetas } from "../datos/Contextos";

/** Opciones de <select> con las 60 recetas agrupadas por módulo */
export function OpcionesRecetas({ conPropia }: { conPropia?: boolean }) {
  const recetas = useRecetas();
  return (
    <>
      {conPropia && <option value="0">Receta propia (en blanco)</option>}
      {([1, 2, 3, 4] as Modulo[]).map((m) => (
        <optgroup key={m} label={`Módulo ${m} · ${MODULOS[m]}`}>
          {recetas
            .filter((r) => r.m === m)
            .map((r) => (
              <option key={r.n} value={r.n}>
                {r.n}. {r.t}
              </option>
            ))}
        </optgroup>
      ))}
    </>
  );
}
