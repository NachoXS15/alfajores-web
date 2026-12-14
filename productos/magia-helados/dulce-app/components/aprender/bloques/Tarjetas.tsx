"use client";
import { Plus } from "lucide-react";
import { useState } from "react";
import { cx } from "@dulce/lib/cx";
import type { Bloque } from "@dulce/lib/tipos";
import { h2 } from "../../ui/estilos";

/** Tarjetas de conceptos que se abren al tocarlas (200 ms, sin rebotes) */
export function Tarjetas({ b, clave }: { b: Extract<Bloque, { t: "tarjetas" }>; clave: string }) {
  const [abiertas, setAbiertas] = useState<number[]>([]);
  const alternar = (i: number) => setAbiertas((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]));
  return (
    <section className="mb-[1.2rem]">
      <h2 className={h2}>{b.titulo}</h2>
      {b.intro && <p className="text-suave">{b.intro}</p>}
      {b.items.map(([t, x], i) => {
        const abierta = abiertas.includes(i);
        const id = `acb-${clave}-${i}`;
        return (
          <div key={i} data-acordeon={abierta ? "abierto" : "cerrado"} className="mb-[.6rem] overflow-hidden rounded-2xl border border-linea bg-superficie">
            <button
              type="button"
              aria-expanded={abierta}
              aria-controls={id}
              onClick={() => alternar(i)}
              className="flex w-full items-center justify-between gap-[.8rem] px-4 py-[.8rem] text-left text-base font-semibold"
            >
              {t}
              <span className="grid size-[30px] flex-none place-items-center rounded-full bg-acento-suave text-acento-txt">
                <Plus aria-hidden className={cx("size-4 transition-transform duration-200 ease-salida", abierta && "rotate-45")} />
              </span>
            </button>
            <div id={id} className={cx("grid transition-[grid-template-rows] duration-200 ease-salida", abierta ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <p className="m-0 px-4 pb-4">{x}</p>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
