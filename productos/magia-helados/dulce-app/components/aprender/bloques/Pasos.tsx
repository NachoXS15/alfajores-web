"use client";
import { ChevronLeft, ChevronRight, Plus, RotateCcw } from "lucide-react";
import { useRef } from "react";
import { useStore } from "@dulce/lib/store";
import type { Bloque } from "@dulce/lib/tipos";
import { Barra, Tarjeta } from "../../ui/Basicos";
import { boton, cajaPaso, cont, filaBotones, h2, tabla, tablaEnv } from "../../ui/estilos";
import { useToast } from "../../shell/Toast";
import { Reflexion } from "./Reflexion";
import { Temporizador } from "./Temporizador";

const tituloPaso = "mb-[.35rem] font-texto text-[1.1rem] font-semibold";

/** Ejercicio guiado paso a paso (con campos para escribir y temporizadores) */
export function Pasos({ b, capId }: { b: Extract<Bloque, { t: "pasos" }>; capId: string }) {
  const [pasos, setPasos] = useStore("pasos");
  const [textos] = useStore("textos");
  const [vueltas, setVueltas] = useStore("vueltas");
  const toast = useToast();
  const caja = useRef<HTMLDivElement>(null);
  const total = b.items.length;
  const idx = Math.min(pasos[b.id] ?? 0, total);
  const fin = idx >= total;
  const p = b.items[Math.min(idx, total - 1)];
  const clave = `${b.id}-${idx}`;

  const ir = (i: number) => {
    setPasos({ ...pasos, [b.id]: Math.max(0, i) });
    // Solo vuelve arriba si el comienzo del ejercicio quedó fuera de la pantalla
    const arriba = caja.current?.getBoundingClientRect().top ?? 0;
    if (arriba < 0) caja.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const sumarVuelta = () => {
    const max = p.vueltas ?? 0;
    const v = Math.min((vueltas[clave] ?? 0) + 1, max);
    setVueltas({ ...vueltas, [clave]: v });
    if (v >= max) toast("¡Listas las vueltas! Pasá al siguiente paso.");
  };

  return (
    <div ref={caja} className="scroll-mt-28">
      <Tarjeta id={"ps-" + b.id}>
        <h2 className={h2}>{b.titulo}</h2>
        {b.intro && <p className="text-suave">{b.intro}</p>}
        <div className="mb-[.4rem] flex items-center justify-between gap-4">
          <span data-paso className="text-[.78rem] font-semibold tracking-[.12em] text-acento-txt uppercase">
            {fin ? "¡Terminaste!" : `Paso ${idx + 1} de ${total}`}
          </span>
          <Barra pct={(idx / total) * 100} className="max-w-[180px]" />
        </div>

        {fin ? (
          <>
            <div className={cajaPaso}>
              <h4 className={tituloPaso}>¡Muy bien!</h4>
              <p className="m-0">Completaste todos los pasos. Tus respuestas quedan guardadas.</p>
            </div>
            {b.items.some((x) => x.campo) && (
              <div className={tablaEnv}>
                <table className={tabla}>
                  <tbody>
                    {b.items.map((x, i) =>
                      x.campo ? (
                        <tr key={i}>
                          <td className="font-semibold">{x.titulo}</td>
                          <td>{textos[`${b.id}-${i}`] || "—"}</td>
                        </tr>
                      ) : null,
                    )}
                  </tbody>
                </table>
              </div>
            )}
            <button type="button" className={boton({ v: "linea", chico: true }) + " mt-[.8rem]"} onClick={() => ir(0)}>
              <RotateCcw aria-hidden />
              Empezar de nuevo
            </button>
          </>
        ) : (
          <>
            <div className={cajaPaso}>
              <h4 className={tituloPaso}>{p.titulo}</h4>
              <p className="m-0">{p.txt}</p>
              {p.campo && <Reflexion b={{ id: clave, pregunta: p.campo }} campo />}
              {p.timer ? <Temporizador clave={clave} minutos={p.timer} titulo={p.titulo} cap={capId} /> : null}
              {p.vueltas ? (
                <div className={cont + " mt-[.8rem] mb-0!"}>
                  <span className="text-[.88rem]">
                    <b data-vueltas>
                      Vueltas hechas: {vueltas[clave] ?? 0} de {p.vueltas}
                    </b>
                  </span>
                  <button type="button" className={boton({ v: "sec", chico: true })} onClick={sumarVuelta}>
                    <Plus aria-hidden />
                    Sumar vuelta
                  </button>
                </div>
              ) : null}
            </div>
            <div className={filaBotones}>
              {idx > 0 && (
                <button type="button" className={boton({ v: "sec" })} onClick={() => ir(idx - 1)}>
                  <ChevronLeft aria-hidden />
                  Anterior
                </button>
              )}
              <button type="button" className={boton()} onClick={() => ir(idx + 1)}>
                {idx === total - 1 ? "Terminar" : "Siguiente"}
                <ChevronRight aria-hidden />
              </button>
            </div>
          </>
        )}
      </Tarjeta>
    </div>
  );
}
