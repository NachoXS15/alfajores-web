import type { Metadata } from "next";
import { Recetario } from "@dulce/components/recetas/Recetario";
import { recetasIndice } from "@dulce/data/recetas";

export const metadata: Metadata = { title: "Recetas" };

export default function PaginaRecetas() {
  return <Recetario recetas={recetasIndice()} />;
}
