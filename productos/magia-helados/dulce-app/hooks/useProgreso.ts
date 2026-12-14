"use client";
import { useMemo } from "react";
import { useCapitulos } from "@dulce/components/datos/Contextos";
import { progreso } from "@dulce/lib/calculos";
import { useStore } from "@dulce/lib/store";

/** Avance general: 60 % capítulos completados + 40 % recetas preparadas. */
export function useProgreso() {
  const [caps] = useStore("caps");
  const [hechas] = useStore("hechas");
  const capitulos = useCapitulos();
  return useMemo(() => progreso(caps, hechas, capitulos.map((c) => c.id)), [caps, hechas, capitulos]);
}
