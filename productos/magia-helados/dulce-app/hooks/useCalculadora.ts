"use client";
import { useRouter } from "@dulce/lib/enlaces";
import { useCallback } from "react";
import { useToast } from "@dulce/components/shell/Toast";
import { EJEMPLO_LIBRO } from "@dulce/data/constantes";
import { costoInicial } from "@dulce/lib/calculos";
import { guardar, leer } from "@dulce/lib/store";
import type { RecetaCosteo } from "@dulce/lib/tipos";

/** Acciones que llevan a la calculadora desde cualquier pantalla. */
export function useCalculadora() {
  const router = useRouter();
  const toast = useToast();

  const cargarEjemplo = useCallback(() => {
    guardar("calc", structuredClone(EJEMPLO_LIBRO));
    router.push("/calculadora");
    toast("Cargué el ejemplo del libro (receta 36).");
  }, [router, toast]);

  /** Abre "Costo y precio" con los ingredientes de la receta (y los precios que ya cargaste) */
  const costear = useCallback(
    (r: Pick<RecetaCosteo, "n" | "L" | "c">) => {
      guardar("calc", costoInicial(r, leer("precios")));
      router.push("/calculadora");
    },
    [router],
  );

  const escalar = useCallback(
    (n: number) => {
      guardar("porc", { ...leer("porc"), receta: n });
      router.push("/calculadora/porciones");
    },
    [router],
  );

  return { cargarEjemplo, costear, escalar };
}
