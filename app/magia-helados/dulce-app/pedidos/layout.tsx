import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProveedorRecetas } from "@dulce/components/datos/Contextos";
import { CabezaPedidos } from "@dulce/components/pedidos/CabezaPedidos";
import { recetasTitulos } from "@dulce/data/recetas";

export const metadata: Metadata = { title: "Pedidos" };

export default function LayoutPedidos({ children }: { children: ReactNode }) {
  return (
    <ProveedorRecetas recetas={recetasTitulos()}>
      <CabezaPedidos />
      {children}
    </ProveedorRecetas>
  );
}
