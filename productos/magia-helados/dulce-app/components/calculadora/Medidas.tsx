"use client";
import { DENSIDADES, MEDIDAS } from "@dulce/data/constantes";
import { aNum, fmt } from "@dulce/lib/formato";
import { useStore } from "@dulce/lib/store";
import type { EstadoMedida } from "@dulce/lib/tipos";
import { Res, Tarjeta } from "../ui/Basicos";
import { Campo, Entrada, Selector } from "../ui/Campos";
import { chicoSuave, fila3, h3, num, tabla, tablaEnv } from "../ui/estilos";

const NOMBRE = { taza: ["taza", "tazas"], cda: ["cucharada", "cucharadas"], cdita: ["cucharadita", "cucharaditas"] } as const;

const EQUIVALENCIAS: [string, string][] = [
  ["1 taza", "240 ml"], ["1 cucharada (cda)", "15 ml"], ["1 cucharadita (cdita)", "5 ml"],
  ["1 taza de azúcar", "≈ 200 g"], ["1 taza de leche en polvo", "≈ 110 g"], ["1 taza de azúcar impalpable", "≈ 120 g"],
  ["1 cda de maicena", "≈ 10 g"], ["1 cda de cacao", "≈ 7 g"], ["1 lata de leche condensada", "≈ 395 g"], ["1 sobre de gelatina", "≈ 7 g"],
];

/** Conversor de tazas y cucharadas a gramos o mililitros */
export function Medidas() {
  const [m, setM] = useStore("medida");
  const cambiar = (x: Partial<EstadoMedida>) => setM({ ...m, ...x });
  const q = aNum(m.cant);
  const ml = q * MEDIDAS[m.med];
  const dens = DENSIDADES.find((x) => x[0] === m.ing) ?? DENSIDADES[0];
  const resultado = dens[2] ? `≈ ${fmt(Math.round((ml / 240) * dens[2] * 10) / 10, 1)} g` : `${fmt(ml, 1)} ml`;

  return (
    <>
      <Tarjeta>
        <div className={fila3}>
          <Campo etiqueta="Cantidad" htmlFor="m-cant">
            <Entrada id="m-cant" inputMode="decimal" value={m.cant} onChange={(e) => cambiar({ cant: e.target.value })} />
          </Campo>
          <Campo etiqueta="Medida" htmlFor="m-med">
            <Selector id="m-med" value={m.med} onChange={(e) => cambiar({ med: e.target.value as EstadoMedida["med"] })}>
              <option value="taza">taza</option>
              <option value="cda">cucharada</option>
              <option value="cdita">cucharadita</option>
            </Selector>
          </Campo>
          <Campo etiqueta="De" htmlFor="m-ing">
            <Selector id="m-ing" value={m.ing} onChange={(e) => cambiar({ ing: e.target.value })}>
              {DENSIDADES.map(([v, t]) => (
                <option key={v} value={v}>
                  {t}
                </option>
              ))}
            </Selector>
          </Campo>
        </div>
        {q > 0 && (
          <Res
            id="m-res"
            etiqueta="Equivale a"
            valor={resultado}
            nota={`${fmt(q, 2)} ${NOMBRE[m.med][q === 1 ? 0 : 1]} de ${dens[1].toLowerCase()}`}
            tipo="destacado"
          />
        )}
      </Tarjeta>
      <Tarjeta>
        <h2 className={h3}>Equivalencias del libro</h2>
        <div className={tablaEnv}>
          <table className={tabla}>
            <tbody>
              {EQUIVALENCIAS.map(([a, b]) => (
                <tr key={a}>
                  <td>{a}</td>
                  <td className={num}>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={chicoSuave + " mt-[.7rem] mb-0"}>La mejor inversión: una balanza digital. Las tazas varían mucho de una casa a otra; los gramos, nunca.</p>
      </Tarjeta>
    </>
  );
}
