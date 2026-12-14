"use client";
import { TOTAL_RECETAS } from "@dulce/data/constantes";
import { useProgreso } from "@dulce/hooks/useProgreso";
import { useStore } from "@dulce/lib/store";
import type { Bloque } from "@dulce/lib/tipos";
import { Res, Tarjeta } from "../../ui/Basicos";
import { gridRes, h2 } from "../../ui/estilos";

/** Resumen de todo lo que hiciste en la app */
export function Logros({ b }: { b: Extract<Bloque, { t: "logros" }> }) {
  const p = useProgreso();
  const [pedidos] = useStore("pedidos");
  const [clientas] = useStore("clientes");
  const [fichas] = useStore("fichas");
  return (
    <Tarjeta>
      <h2 className={h2}>{b.titulo}</h2>
      <div className={gridRes(true)}>
        <Res etiqueta="Tu avance" valor={`${p.pct}%`} tipo="destacado" />
        <Res etiqueta="Recetas hechas" valor={p.hechas} nota={`de ${TOTAL_RECETAS}`} />
        <Res etiqueta="Capítulos" valor={p.caps} nota={`de ${p.totalCaps}`} />
        <Res etiqueta="Pedidos" valor={pedidos.length} nota={`${clientas.length} clientas · ${fichas.length} fichas`} />
      </div>
    </Tarjeta>
  );
}
