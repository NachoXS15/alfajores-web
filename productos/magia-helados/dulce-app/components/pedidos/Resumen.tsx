"use client";
import { useMemo, useState } from "react";
import { useDinero } from "@dulce/hooks/useDinero";
import { pedidosPeriodo, totalPedido, totales, type Periodo } from "@dulce/lib/calculos";
import { aNum, fmt } from "@dulce/lib/formato";
import { useStore } from "@dulce/lib/store";
import type { Pedido } from "@dulce/lib/tipos";
import { Res, Tarjeta } from "../ui/Basicos";
import { chicoSuave, chip, filaChips, gridRes, grilla2, h3, num, tabla } from "../ui/estilos";

const PERIODOS: [Periodo, string][] = [["semana", "Esta semana"], ["mes", "Este mes"], ["todo", "Todo"]];

/** Ventas, cobros, ganancia estimada y cuánto separar para reponer */
export function Resumen() {
  const [pedidos] = useStore("pedidos");
  const plata = useDinero();
  const [per, setPer] = useState<Periodo>("mes");
  const peds = useMemo(() => pedidosPeriodo(pedidos, per), [pedidos, per]);
  const t = totales(peds);
  const pendientes = peds.filter((p) => !p.entregado).length;

  const ranking = (clave: (p: Pedido) => string, valor: (p: Pedido) => number) => {
    const acum: Record<string, number> = {};
    peds.forEach((p) => {
      const k = clave(p);
      acum[k] = (acum[k] || 0) + valor(p);
    });
    return Object.entries(acum)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  };
  const productos = ranking((p) => p.producto || "Sin nombre", (p) => aNum(p.cant) || 0);
  const clientas = ranking((p) => p.cliente || "Sin nombre", totalPedido);

  return (
    <>
      <div className={filaChips}>
        {PERIODOS.map(([v, x]) => (
          <button key={v} type="button" className={chip(per === v)} aria-pressed={per === v} onClick={() => setPer(v)}>
            {x}
          </button>
        ))}
      </div>
      <div className={gridRes(true) + " mb-4"}>
        <Res etiqueta="Vendido" valor={plata(t.vendido)} nota={`${peds.length} pedidos`} tipo="destacado" />
        <Res etiqueta="Cobrado" valor={plata(t.cobrado)} nota={`${plata(t.porCobrar)} por cobrar`} />
        <Res etiqueta="Ganancia estimada" valor={plata(t.ganancia)} nota={t.sinCosto ? `${t.sinCosto} sin costo cargado` : "según tus costos"} tipo={t.ganancia > 0 ? "verde" : ""} />
        <Res etiqueta="Pendientes" valor={pendientes} nota="por entregar" />
      </div>
      <Tarjeta suave>
        <h2 className={h3}>Separá tu plata</h2>
        <p className="m-0">
          Lo que entra por ventas no es todo ganancia. De lo cobrado, separá <b>{plata(Math.min(t.costo, t.cobrado || t.costo))}</b> para reponer ingredientes y packaging antes de usar el resto.
        </p>
      </Tarjeta>
      <div className={grilla2}>
        <Ranking titulo="Lo que más sale" filas={productos.map(([k, v]) => [k, fmt(v)])} />
        <Ranking titulo="Tus mejores clientas" filas={clientas.map(([k, v]) => [k, plata(v)])} />
      </div>
    </>
  );
}

function Ranking({ titulo, filas }: { titulo: string; filas: [string, string][] }) {
  return (
    <Tarjeta>
      <h2 className={h3}>{titulo}</h2>
      {filas.length ? (
        <table className={tabla}>
          <tbody>
            {filas.map(([k, v]) => (
              <tr key={k}>
                <td>{k}</td>
                <td className={num}>
                  <b>{v}</b>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className={chicoSuave + " m-0"}>Sin pedidos en este período.</p>
      )}
    </Tarjeta>
  );
}
