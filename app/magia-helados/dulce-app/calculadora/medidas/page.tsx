import type { Metadata } from "next";
import { Medidas } from "@dulce/components/calculadora/Medidas";

export const metadata: Metadata = { title: "Medidas" };

export default function PaginaMedidas() {
  return <Medidas />;
}
