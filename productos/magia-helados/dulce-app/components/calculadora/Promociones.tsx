"use client";
import { Check, TriangleAlert } from "lucide-react";
import { useDinero, useMoneda } from "@dulce/hooks/useDinero";
import { calcularCosto, costoInicial } from "@dulce/lib/calculos";
import { aNum, fmt } from "@dulce/lib/formato";
import { leer, useStore } from "@dulce/lib/store";
import type { EstadoPromo } from "@dulce/lib/tipos";
import { Aviso, Res, Tarjeta } from "../ui/Basicos";
import { Campo, CampoPlata, Entrada } from "../ui/Campos";
import { boton, chicoSuave, fila2, gridRes, grilla3, h3 } from "../ui/estilos";
import { useToast } from "../shell/Toast";
import { useBuscarReceta } from "./CostoPrecio";

/** Descuentos, combos y tarjeta de fidelidad: ¿siguen dejando ganancia? */
export function Promociones() {
  const [p, setP] = useStore("promo");
  const moneda = useMoneda();
  const plata = useDinero();
  const toast = useToast();
  const buscar = useBuscarReceta();
  const cambiar = (x: Partial<EstadoPromo>) => setP({ ...p, ...x });
  const precio = aNum(p.precio);
  const costo = aNum(p.costo);
  const ok = precio > 0 && costo >= 0;
  const ganNormal = precio - costo;

  const traer = () => {
    const res = calcularCosto(leer("calc") ?? costoInicial(buscar(36), leer("precios")));
    if (!Number.isFinite(res.costoUni)) {
      toast("Primero completá un cálculo en “Costo y precio”.");
      return;
    }
    cambiar({ precio: String(Math.round(res.precio * 100) / 100).replace(".", ","), costo: String(Math.round(res.costoUni * 100) / 100).replace(".", ",") });
  };

  const falta = <p className={chicoSuave + " m-0"}>Completá precio y costo.</p>;

  // Descuento
  const d = aNum(p.desc) || 0;
  const precioDesc = precio * (1 - d / 100);
  const ganDesc = precioDesc - costo;
  // Combo
  const n = aNum(p.combN);
  const cp = aNum(p.combP);
  const ganCombo = cp - n * costo;
  // Fidelidad
  const s = aNum(p.sellos);

  return (
    <>
      <Tarjeta>
        <p className="text-suave">Calculá siempre el margen antes de lanzar una promoción: un descuento que no deja ganancia no es una promoción, es una pérdida.</p>
        <div className={fila2}>
          <Campo etiqueta="Precio normal por unidad" htmlFor="pr-precio">
            <CampoPlata id="pr-precio" valor={p.precio} onCambio={(v) => cambiar({ precio: v })} moneda={moneda} />
          </Campo>
          <Campo etiqueta="Costo por unidad" htmlFor="pr-costo">
            <CampoPlata id="pr-costo" valor={p.costo} onCambio={(v) => cambiar({ costo: v })} moneda={moneda} />
          </Campo>
        </div>
        <button type="button" className={boton({ v: "linea", chico: true })} onClick={traer}>
          Traer los datos de mi último cálculo
        </button>
      </Tarjeta>

      <div className={grilla3}>
        <Tarjeta>
          <h2 className={h3}>Descuento</h2>
          <Campo etiqueta="Descuento (%)" htmlFor="pr-desc">
            <Entrada id="pr-desc" inputMode="decimal" value={p.desc} onChange={(e) => cambiar({ desc: e.target.value })} />
          </Campo>
          <div id="pr-r1">
            {ok ? (
              <>
                <DosRes a="Precio con descuento" av={plata(precioDesc)} b="Ganás por unidad" bv={plata(ganDesc)} signo={ganDesc} />
                <AlertaGanancia g={ganDesc} normal={ganNormal} />
              </>
            ) : (
              falta
            )}
          </div>
        </Tarjeta>

        <Tarjeta>
          <h2 className={h3}>Combo o precio por cantidad</h2>
          <div className={fila2}>
            <Campo etiqueta="Unidades" htmlFor="pr-cn">
              <Entrada id="pr-cn" inputMode="decimal" value={p.combN} onChange={(e) => cambiar({ combN: e.target.value })} />
            </Campo>
            <Campo etiqueta="Precio del combo" htmlFor="pr-cp">
              <Entrada id="pr-cp" inputMode="decimal" placeholder="Total" value={p.combP} onChange={(e) => cambiar({ combP: e.target.value })} />
            </Campo>
          </div>
          {!ok ? (
            falta
          ) : n > 0 && cp > 0 ? (
            <>
              <DosRes a="Cada unidad sale" av={plata(cp / n)} b="Ganás en el combo" bv={plata(ganCombo)} signo={ganCombo} />
              <p className={chicoSuave + " mt-2 mb-0"}>
                Sin combo ganarías {plata(n * ganNormal)} (descuento real: {fmt((1 - cp / (n * precio)) * 100, 0)} %).
              </p>
              <AlertaGanancia g={ganCombo} normal={n * ganNormal} />
            </>
          ) : (
            <p className={chicoSuave + " m-0"}>Poné cuántas unidades y el precio total del combo.</p>
          )}
        </Tarjeta>

        <Tarjeta>
          <h2 className={h3}>Tarjeta de fidelidad</h2>
          <Campo etiqueta="Compras para un regalo" htmlFor="pr-s" ayuda="El libro propone: con cinco compras, un vasito de regalo.">
            <Entrada id="pr-s" inputMode="decimal" value={p.sellos} onChange={(e) => cambiar({ sellos: e.target.value })} />
          </Campo>
          {!ok
            ? falta
            : s > 0 && (
                <>
                  <DosRes a="El regalo te cuesta" av={plata(costo)} b="Descuento real" bv={fmt((costo / (s * precio)) * 100, 1) + " %"} signo={1} />
                  <p className={chicoSuave + " mt-2 mb-0"}>
                    Cada {fmt(s)} compras ganás {plata(s * ganNormal - costo)} en lugar de {plata(s * ganNormal)}.
                  </p>
                </>
              )}
        </Tarjeta>
      </div>
    </>
  );
}

function DosRes({ a, av, b, bv, signo }: { a: string; av: string; b: string; bv: string; signo: number }) {
  return (
    <div className={gridRes()}>
      <Res etiqueta={a} valor={av} />
      <Res etiqueta={b} valor={bv} tipo={signo > 0 ? "verde" : "rojo"} />
    </div>
  );
}

function AlertaGanancia({ g, normal }: { g: number; normal: number }) {
  if (g <= 0)
    return (
      <Aviso tipo="alerta" icono={TriangleAlert}>
        No deja ganancia: es una pérdida.
      </Aviso>
    );
  if (g < normal * 0.5) return <Aviso>Perdés más de la mitad de tu ganancia. Usala solo para fechas puntuales.</Aviso>;
  return (
    <Aviso tipo="ok" icono={Check}>
      Sigue dejando ganancia.
    </Aviso>
  );
}
