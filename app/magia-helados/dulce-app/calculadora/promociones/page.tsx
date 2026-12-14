import type { Metadata } from "next";
import { Promociones } from "@dulce/components/calculadora/Promociones";

export const metadata: Metadata = { title: "Promociones" };

export default function PaginaPromociones() {
  return <Promociones />;
}
