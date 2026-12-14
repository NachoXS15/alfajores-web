import type { Metadata } from "next";
import { Clientas } from "@dulce/components/pedidos/Clientas";

export const metadata: Metadata = { title: "Clientas" };

export default function PaginaClientas() {
  return <Clientas />;
}
