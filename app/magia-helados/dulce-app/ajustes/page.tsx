import type { Metadata } from "next";
import { Ajustes } from "@dulce/components/ajustes/Ajustes";

export const metadata: Metadata = { title: "Ajustes" };

export default function PaginaAjustes() {
  return <Ajustes />;
}
