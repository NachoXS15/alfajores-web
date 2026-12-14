"use client";
import { useState } from "react";
import type { Bloque } from "@dulce/lib/tipos";
import { Tarjeta } from "../../ui/Basicos";
import { cajaPaso, h2, opcion } from "../../ui/estilos";

/** "¿Qué le pasó a tu helado?": elegís el problema y ves la causa y la solución */
export function Selector({ b }: { b: Extract<Bloque, { t: "selector" }> }) {
  const [elegida, setElegida] = useState<number | null>(null);
  const o = elegida != null ? b.opciones[elegida] : null;
  return (
    <Tarjeta>
      <h2 className={h2}>{b.titulo}</h2>
      {b.intro && <p className="text-suave">{b.intro}</p>}
      <div className="mb-[.6rem] flex flex-wrap gap-2">
        {b.opciones.map(([nombre], i) => (
          <button key={i} type="button" data-opcion className={opcion(elegida === i ? "elegida" : undefined)} aria-pressed={elegida === i} onClick={() => setElegida(i)}>
            {nombre}
          </button>
        ))}
      </div>
      {o && (
        <div className={cajaPaso}>
          <h4 className="mb-[.35rem] font-texto text-[1.1rem] font-semibold">{o[0]}</h4>
          <p>
            <b>Por qué pasa:</b> {o[1]}
          </p>
          <p className="m-0">
            <b>Cómo lo solucionás:</b> {o[2]}
          </p>
        </div>
      )}
    </Tarjeta>
  );
}
