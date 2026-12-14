import type { Metadata } from "next";
import { Resumen } from "@dulce/components/pedidos/Resumen";

export const metadata: Metadata = { title: "Resumen" };

export default function PaginaResumen() {
  return <Resumen />;
}
