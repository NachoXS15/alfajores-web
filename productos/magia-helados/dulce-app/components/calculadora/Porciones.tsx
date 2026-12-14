"use client";
import { Link } from "@dulce/lib/enlaces";
import { ENVASES } from "@dulce/data/constantes";
import { useCalculadora } from "@dulce/hooks/useCalculadora";
import { cx } from "@dulce/lib/cx";
import { cantLinda, objetivoLitros } from "@dulce/lib/calculos";
import { aNum, fmt } from "@dulce/lib/formato";
import { useStore } from "@dulce/lib/store";
import type { EstadoPorciones, RecetaCosteo } from "@dulce/lib/tipos";
import { Res, Tarjeta } from "../ui/Basicos";
import { Campo, Entrada, Selector } from "../ui/Campos";
import { boton, chicoSuave, fila2, filaBotones, gridRes, h2, h3, num, tabla, tablaEnv } from "../ui/estilos";
import { OpcionesRecetas } from "../ui/SelectorReceta";
import { useBuscarReceta } from "./CostoPrecio";

/** Agrandar o achicar una receta y calcular tandas de máquina */
export function Porciones() {
  const [p, setP] = useStore("porc");
  const { costear } = useCalculadora();
  const buscar = useBuscarReceta();
  const cambiar = (x: Partial<EstadoPorciones>) => setP({ ...p, ...x });
  const r = buscar(p.receta);
  const objetivo = objetivoLitros(p);
  const maq = aNum(p.maquina);

  return (
    <>
      <Tarjeta>
        <Campo etiqueta="Receta" htmlFor="p-receta">
          <Selector id="p-receta" value={p.receta} onChange={(e) => cambiar({ receta: +e.target.value })}>
            <OpcionesRecetas />
          </Selector>
        </Campo>
        <div className={fila2}>
          <Campo etiqueta="Quiero hacer" htmlFor="p-modo">
            <Selector id="p-modo" value={p.modo} onChange={(e) => cambiar({ modo: e.target.value as EstadoPorciones["modo"] })}>
              <option value="porciones">Porciones (125 ml)</option>
              <option value="litros">Litros</option>
              <option value="envases">Envases</option>
            </Selector>
          </Campo>
          <Campo etiqueta="Cantidad" htmlFor="p-cant">
            <Entrada id="p-cant" inputMode="decimal" value={p.cant} onChange={(e) => cambiar({ cant: e.target.value })} />
          </Campo>
          {p.modo === "envases" && (
            <Campo etiqueta="Tamaño del envase" htmlFor="p-env">
              <Selector id="p-env" value={p.envMl} onChange={(e) => cambiar({ envMl: e.target.value })}>
                {ENVASES.filter((x) => x[0] !== "otro").map(([v, t]) => (
                  <option key={v} value={v}>
                    {t}
                  </option>
                ))}
              </Selector>
            </Campo>
          )}
          <Campo etiqueta="Capacidad de tu máquina (litros)" htmlFor="p-maq" ayuda="Llenala solo hasta dos tercios.">
            <Entrada id="p-maq" inputMode="decimal" placeholder="Opcional" value={p.maquina} onChange={(e) => cambiar({ maquina: e.target.value })} />
          </Campo>
        </div>
      </Tarjeta>

      <Tarjeta id="p-res">
        {!r || !(objetivo > 0) ? (
          <p className="m-0 text-suave">Poné cuánto querés hacer.</p>
        ) : (
          <ResultadoPorciones r={r} objetivo={objetivo} maq={maq} onCostear={() => costear(r)} />
        )}
      </Tarjeta>
    </>
  );
}

function ResultadoPorciones({ r, objetivo, maq, onCostear }: { r: RecetaCosteo; objetivo: number; maq: number; onCostear: () => void }) {
  const f = objetivo / r.L;
  const tandas = maq > 0 ? Math.ceil(objetivo / maq - 1e-9) : null;
  return (
    <>
      <h2 className={h2}>
        {r.n}. {r.t}
      </h2>
      <div className={gridRes(true)}>
        <Res etiqueta="La receta rinde" valor={`${fmt(r.L, 2)} L`} nota={`${r.P} porciones`} />
        <Res etiqueta="Vas a hacer" valor={`${fmt(objetivo, 2)} L`} nota={`${Math.floor(objetivo / 0.125 + 1e-9)} porciones de 125 ml`} tipo="destacado" />
        <Res etiqueta="Multiplicá la receta" valor={`× ${fmt(f, 2)}`} nota={f > 1 ? "más grande" : f < 1 ? "más chica" : "igual"} />
        <Res etiqueta="Tandas en la máquina" valor={tandas ?? "—"} nota={tandas ? `de hasta ${fmt(maq, 2)} L` : "sin máquina: método del batido"} />
      </div>
      <h3 className={h3 + " mt-[1.2rem]"}>Ingredientes para {fmt(objetivo, 2)} litros</h3>
      <div className={tablaEnv}>
        <table className={tabla}>
          <thead>
            <tr>
              <th>Ingrediente</th>
              <th className={num}>Receta</th>
              <th className={num}>Para vos</th>
            </tr>
          </thead>
          <tbody>
            {r.c.map(([n, q, u, o]) => (
              <tr key={n + u}>
                <td>
                  {n}
                  {o && <span className={chicoSuave}> (opcional)</span>}
                </td>
                <td className={num}>{cantLinda(q, u)}</td>
                <td className={num}>
                  <b>{cantLinda(q * f, u)}</b>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={chicoSuave + " mt-[.8rem] mb-0"}>
        Sumá las pizcas de sal y lo que la receta indica a gusto o como alternativa. Los rendimientos son orientativos: dependen de tu freezer, de la máquina y de los ingredientes.
      </p>
      <div className={cx(filaBotones, "mt-[.8rem]")}>
        <Link href={"/recetas/" + r.n} className={boton({ v: "linea", chico: true })}>
          Ver la receta completa
        </Link>
        <button type="button" className={boton({ v: "linea", chico: true })} onClick={onCostear}>
          Calcular su costo
        </button>
      </div>
    </>
  );
}
