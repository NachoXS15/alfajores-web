"use client";
import { usePathname } from "@dulce/lib/enlaces";
import { TABS_CALC } from "@dulce/data/constantes";
import { Cabeza, Pestanas } from "../ui/Basicos";

/** Título y pestañas de la calculadora */
export function CabezaCalculadora() {
  const ruta = usePathname();
  const tab = TABS_CALC.find(([href]) => href === ruta) ?? TABS_CALC[0];
  return (
    <>
      <Cabeza ceja="Calculadora" titulo={tab[2]} />
      <Pestanas items={TABS_CALC} activa={tab[0]} />
    </>
  );
}
