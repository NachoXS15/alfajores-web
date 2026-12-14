"use client";
import { useMoneda } from "@dulce/hooks/useDinero";
import { calcularCosto, costoInicial, equilibrio } from "@dulce/lib/calculos";
import { leer, useStore } from "@dulce/lib/store";
import type { EstadoEquilibrio } from "@dulce/lib/tipos";
import { Res, Tarjeta } from "../ui/Basicos";
import { Campo, CampoPlata, Entrada } from "../ui/Campos";
import { boton, fila2, gridRes, h2 } from "../ui/estilos";
import { useToast } from "../shell/Toast";
import { useBuscarReceta } from "./CostoPrecio";

/** Punto de equilibrio: costos fijos ÷ ganancia por unidad (ejemplo del libro: 36.000 ÷ 900 = 40) */
export function CuantosVender() {
  const [e, setE] = useStore("equil");
  const moneda = useMoneda();
  const toast = useToast();
  const buscar = useBuscarReceta();
  const cambiar = (x: Partial<EstadoEquilibrio>) => setE({ ...e, ...x });
  const r = equilibrio(e);

  const traer = () => {
    const res = calcularCosto(leer("calc") ?? costoInicial(buscar(36), leer("precios")));
    if (!Number.isFinite(res.gan)) {
      toast("Primero completá un cálculo en “Costo y precio”.");
      return;
    }
    cambiar({ gan: String(Math.round(res.gan * 100) / 100).replace(".", ","), porTanda: String(res.unidades) });
    toast("Listo: traje tu ganancia por unidad.");
  };

  return (
    <>
      <Tarjeta>
        <p className="text-suave">
          Sumá tus costos fijos del mes (por ejemplo, el aumento en la factura de luz por el freezer, publicidad e impuestos) y dividilo por tu ganancia por unidad.
        </p>
        <div className={fila2}>
          <Campo etiqueta="Costos fijos del mes" htmlFor="e-fijos">
            <CampoPlata id="e-fijos" valor={e.fijos} onCambio={(v) => cambiar({ fijos: v })} moneda={moneda} placeholder="Ej: 36.000" />
          </Campo>
          <Campo etiqueta="Ganancia por unidad" htmlFor="e-gan">
            <CampoPlata id="e-gan" valor={e.gan} onCambio={(v) => cambiar({ gan: v })} moneda={moneda} placeholder="Ej: 900" />
          </Campo>
          <Campo etiqueta="Unidades por tanda" htmlFor="e-tanda">
            <Entrada id="e-tanda" inputMode="decimal" value={e.porTanda} placeholder="Ej: 10" onChange={(x) => cambiar({ porTanda: x.target.value })} />
          </Campo>
          <Campo etiqueta="Cuánto querés ganar en el mes (opcional)" htmlFor="e-meta">
            <CampoPlata id="e-meta" valor={e.meta} onCambio={(v) => cambiar({ meta: v })} moneda={moneda} placeholder="Ej: 150.000" />
          </Campo>
        </div>
        <button type="button" className={boton({ v: "linea", chico: true })} onClick={traer}>
          Traer los datos de mi último cálculo
        </button>
      </Tarjeta>

      <Tarjeta id="e-res">
        {!r ? (
          <p className="m-0 text-suave">
            Completá tus costos fijos y tu ganancia por unidad para ver el resultado. Ejemplo del libro: fijos de $36.000 y $900 por vasito → 40 vasitos al mes.
          </p>
        ) : (
          <>
            <h2 className={h2}>Resultado</h2>
            <div className={gridRes()}>
              <Res etiqueta="Para cubrir tus fijos" valor={`${r.cubrir} unidades`} nota={`al mes${r.tandasCubrir ? " · " + r.tandasCubrir + " tandas" : ""}`} tipo="destacado" />
              <Res etiqueta="Empezás a ganar" valor={`desde la ${r.cubrir + 1}`} nota={`≈ ${Math.ceil(r.cubrir / 4.33)} por semana para cubrir`} tipo="verde" />
              {r.conMeta && (
                <>
                  <Res etiqueta="Para tu meta" valor={`${r.conMeta} unidades`} nota={`al mes${r.tandasMeta ? " · " + r.tandasMeta + " tandas" : ""}`} />
                  <Res
                    etiqueta="Por semana"
                    valor={`${Math.ceil(r.conMeta / 4.33)} unidades`}
                    nota={r.tandasMeta ? `≈ ${Math.ceil(r.tandasMeta / 4.33)} tandas por semana` : "para llegar a tu meta"}
                  />
                </>
              )}
            </div>
          </>
        )}
      </Tarjeta>
    </>
  );
}
