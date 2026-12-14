import type { Metadata } from "next";
import { Porciones } from "@dulce/components/calculadora/Porciones";

export const metadata: Metadata = { title: "Porciones" };

export default function PaginaPorciones() {
  return <Porciones />;
}
