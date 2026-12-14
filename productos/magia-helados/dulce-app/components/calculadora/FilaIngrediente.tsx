"use client";
import { Trash2 } from "lucide-react";
import { memo } from "react";
import { UNIDADES_ENV } from "@dulce/data/constantes";
import { costoFila } from "@dulce/lib/calculos";
import type { FilaIngrediente as Fila, Unidad, UnidadEnvase } from "@dulce/lib/tipos";
import { Entrada, Selector } from "../ui/Campos";
import { botonIcono } from "../ui/estilos";

const miniEtiqueta = "mb-[.2rem] block text-[.72rem] font-semibold tracking-[.05em] text-suave uppercase";
const unidadAngosta = "w-[74px] flex-none";

/**
 * Un ingrediente de la calculadora: cuánto usás, de qué envase y cuánto te costó.
 * memo + callbacks por índice: al escribir en una fila, las demás no se vuelven a dibujar.
 */
export const FilaIngrediente = memo(function FilaIngrediente({
  i, fila, moneda, dinero, onCambio, onQuitar,
}: {
  i: number;
  fila: Fila;
  moneda: string;
  dinero: (n: number) => string;
  onCambio: (i: number, cambios: Partial<Fila>) => void;
  onQuitar: (i: number) => void;
}) {
  const costo = costoFila(fila);
  return (
    <div className="mb-[.6rem] rounded-2xl border border-linea bg-fondo p-3 lg:grid lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto] lg:items-end lg:gap-[.6rem] lg:px-[.7rem] lg:py-[.6rem]">
      <div className="mb-[.55rem] flex items-center gap-2 lg:mb-0">
        <Entrada aria-label="Ingrediente" value={fila.nombre} placeholder="Ingrediente" onChange={(e) => onCambio(i, { nombre: e.target.value })} className="flex-1 bg-superficie! font-semibold" />
        <button type="button" className={botonIcono(true)} onClick={() => onQuitar(i)} aria-label="Quitar ingrediente">
          <Trash2 aria-hidden />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-[.55rem] lg:contents">
        <div>
          <span className={miniEtiqueta}>Usás</span>
          <div className="flex gap-[.35rem]">
            <Entrada inputMode="decimal" aria-label="Cantidad que usás" value={fila.usa} onChange={(e) => onCambio(i, { usa: e.target.value })} className="min-w-0 bg-superficie!" />
            <Selector
              aria-label="Unidad"
              envoltura={unidadAngosta}
              className="bg-superficie! pr-7!"
              value={fila.u}
              onChange={(e) => {
                const u = e.target.value as Unidad;
                onCambio(i, { u, envU: UNIDADES_ENV[u][0] });
              }}
            >
              <option>g</option>
              <option>ml</option>
              <option>u</option>
            </Selector>
          </div>
        </div>
        <div>
          <span className={miniEtiqueta}>Envase</span>
          <div className="flex gap-[.35rem]">
            <Entrada inputMode="decimal" aria-label="Cantidad del envase" placeholder="Ej: 1" value={fila.env} onChange={(e) => onCambio(i, { env: e.target.value })} className="min-w-0 bg-superficie!" />
            <Selector aria-label="Unidad del envase" envoltura={unidadAngosta} className="bg-superficie! pr-7!" value={fila.envU} onChange={(e) => onCambio(i, { envU: e.target.value as UnidadEnvase })}>
              {UNIDADES_ENV[fila.u].map((u) => (
                <option key={u}>{u}</option>
              ))}
            </Selector>
          </div>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <span className={miniEtiqueta}>Precio del envase</span>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-[.85rem] -translate-y-1/2 font-semibold text-suave">{moneda}</span>
            <Entrada inputMode="decimal" aria-label="Precio del envase" placeholder="0" value={fila.precio} onChange={(e) => onCambio(i, { precio: e.target.value })} className="bg-superficie! pl-8" />
          </div>
        </div>
      </div>
      <div className="mt-[.55rem] flex items-center justify-between text-[.9rem] text-suave lg:m-0 lg:min-w-[90px] lg:flex-col lg:items-end">
        <span>Costo</span>
        <b className="text-[1.05rem] text-tinta tabular-nums">{Number.isFinite(costo) ? dinero(costo) : "—"}</b>
      </div>
    </div>
  );
});
