"use client";
import { usePathname } from "@dulce/lib/enlaces";
import { TABS_PEDIDOS } from "@dulce/data/constantes";
import { Cabeza, Pestanas } from "../ui/Basicos";

export function CabezaPedidos() {
  const ruta = usePathname();
  const activa = TABS_PEDIDOS.find(([href]) => href === ruta)?.[0] ?? "/pedidos";
  return (
    <>
      <Cabeza
        ceja="Tu emprendimiento"
        titulo="Pedidos y clientas"
        bajada="Llevá registro de todo: en un par de meses vas a saber qué te conviene producir, cuándo vendés más y cuánto ganás de verdad."
      />
      <Pestanas items={TABS_PEDIDOS} activa={activa} />
    </>
  );
}
