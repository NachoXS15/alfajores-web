import type { Metadata } from "next";
import { CuantosVender } from "@dulce/components/calculadora/CuantosVender";

export const metadata: Metadata = { title: "¿Cuánto tengo que vender?" };

export default function PaginaVender() {
  return <CuantosVender />;
}
