import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CabezaCalculadora } from "@dulce/components/calculadora/CabezaCalculadora";
import { ProveedorRecetas } from "@dulce/components/datos/Contextos";
import { recetasCosteo } from "@dulce/data/recetas";

export const metadata: Metadata = { title: "Calculadora" };

/* La calculadora recibe solo lo necesario para costear: rendimiento e ingredientes de cada receta */
export default function LayoutCalculadora({ children }: { children: ReactNode }) {
  return (
    <ProveedorRecetas recetas={recetasCosteo()}>
      <CabezaCalculadora />
      {children}
    </ProveedorRecetas>
  );
}
