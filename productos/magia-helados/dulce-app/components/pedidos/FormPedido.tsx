"use client";
import { Check } from "lucide-react";
import { useDinero } from "@dulce/hooks/useDinero";
import { aNum } from "@dulce/lib/formato";
import { useStore } from "@dulce/lib/store";
import type { Pedido } from "@dulce/lib/tipos";
import { useRecetas } from "../datos/Contextos";
import { Campo, Entrada } from "../ui/Campos";
import { Tilde } from "../ui/Check";
import { boton, fila2, fila3, filaBotones, h2 } from "../ui/estilos";

export type BorradorPedido = Omit<Pedido, "id" | "entregado"> & { id?: string; entregado?: boolean };

export const pedidoVacio = (fecha: string): BorradorPedido => ({ cliente: "", producto: "", cant: "1", precio: "", costo: "", fecha, notas: "", pagado: false });

/** Formulario de pedido: si el producto es una ficha guardada, completa precio y costo */
export function FormPedido({ valor, onCambio, onGuardar, onCancelar }: { valor: BorradorPedido; onCambio: (v: BorradorPedido) => void; onGuardar: () => void; onCancelar: () => void }) {
  const [clientas] = useStore("clientes");
  const [fichas] = useStore("fichas");
  const recetas = useRecetas();
  const plata = useDinero();
  const total = (aNum(valor.cant) || 0) * (aNum(valor.precio) || 0);

  const cambiar = (x: Partial<BorradorPedido>) => {
    const nuevo = { ...valor, ...x };
    if ("producto" in x) {
      const ficha = fichas.find((f) => f.nombre.toLowerCase() === String(x.producto).trim().toLowerCase());
      if (ficha) {
        nuevo.precio = String(ficha.precio).replace(".", ",");
        nuevo.costo = String(ficha.costo).replace(".", ",");
      }
    }
    onCambio(nuevo);
  };

  return (
    <div className="mb-4 rounded-tarjeta border-[1.5px] border-acento-txt bg-superficie p-[1.1rem]">
      <h2 className={h2}>{valor.id ? "Editar pedido" : "Nuevo pedido"}</h2>
      <div className={fila2}>
        <Campo etiqueta="Clienta" htmlFor="fp-cli">
          <Entrada id="fp-cli" list="dl-cli" placeholder="Nombre" value={valor.cliente} onChange={(e) => cambiar({ cliente: e.target.value })} autoFocus />
          <datalist id="dl-cli">
            {clientas.map((c) => (
              <option key={c.id} value={c.nombre} />
            ))}
          </datalist>
        </Campo>
        <Campo etiqueta="Fecha de entrega" htmlFor="fp-fecha">
          <Entrada type="date" id="fp-fecha" value={valor.fecha} onChange={(e) => cambiar({ fecha: e.target.value })} />
        </Campo>
      </div>
      <Campo etiqueta="Producto" htmlFor="fp-prod" ayuda="Si elegís una ficha guardada, se completan el precio y el costo.">
        <Entrada id="fp-prod" list="dl-prod" placeholder="Ej: Vainilla · vasito 125 ml" value={valor.producto} onChange={(e) => cambiar({ producto: e.target.value })} />
        <datalist id="dl-prod">
          {fichas.map((f) => (
            <option key={f.id} value={f.nombre} />
          ))}
          {recetas.map((r) => (
            <option key={r.n} value={r.t} />
          ))}
        </datalist>
      </Campo>
      <div className={fila3}>
        <Campo etiqueta="Cantidad" htmlFor="fp-cant">
          <Entrada id="fp-cant" inputMode="decimal" value={valor.cant} onChange={(e) => cambiar({ cant: e.target.value })} />
        </Campo>
        <Campo etiqueta="Precio c/u" htmlFor="fp-precio">
          <Entrada id="fp-precio" inputMode="decimal" value={valor.precio} onChange={(e) => cambiar({ precio: e.target.value })} />
        </Campo>
        <Campo etiqueta="Costo c/u" htmlFor="fp-costo">
          <Entrada id="fp-costo" inputMode="decimal" placeholder="Opcional" value={valor.costo} onChange={(e) => cambiar({ costo: e.target.value })} />
        </Campo>
      </div>
      <Campo etiqueta="Notas" htmlFor="fp-notas">
        <Entrada id="fp-notas" placeholder="Dirección, sabores, seña…" value={valor.notas} onChange={(e) => cambiar({ notas: e.target.value })} />
      </Campo>
      <Tilde marcada={valor.pagado} onCambio={(v) => cambiar({ pagado: v })} texto="Ya está pagado" />
      <p className="text-[.88rem] font-semibold" id="fp-total">
        {total ? "Total: " + plata(total) : ""}
      </p>
      <div className={filaBotones}>
        <button type="button" className={boton()} onClick={onGuardar}>
          <Check aria-hidden />
          Guardar pedido
        </button>
        <button type="button" className={boton({ v: "sec" })} onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </div>
  );
}
