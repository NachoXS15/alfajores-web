"use client";
import { RotateCcw } from "lucide-react";
import { useStore } from "@dulce/lib/store";
import type { Bloque } from "@dulce/lib/tipos";
import { Tarjeta } from "../../ui/Basicos";
import { Check, listaChecks } from "../../ui/Check";
import { boton, cont, etq, h2 } from "../../ui/estilos";
import { useToast } from "../../shell/Toast";

/** Lista de acciones para tildar (queda guardada; algunas se reinician cada día o semana) */
export function Checklist({ b }: { b: Extract<Bloque, { t: "checklist" }> }) {
  const [checks, setChecks] = useStore("checks");
  const toast = useToast();
  const hechos = (checks[b.id] ?? []).length;
  const reiniciar = () => {
    const copia = { ...checks };
    delete copia[b.id];
    setChecks(copia);
  };
  return (
    <Tarjeta>
      <div className={cont}>
        <h2 className={h2 + " mb-0!"}>{b.titulo}</h2>
        <span className={etq("acento")} data-cuenta>
          {hechos}/{b.items.length}
        </span>
      </div>
      <div className={listaChecks}>
        {b.items.map(([t, s], i) => (
          <Check key={i} lista={b.id} i={i} texto={t} sub={s} onTildar={(v, total) => v && total === b.items.length && toast("¡Lista completa!")} />
        ))}
      </div>
      {b.reset && (
        <button type="button" className={boton({ v: "linea", chico: true }) + " mt-[.8rem]"} onClick={reiniciar}>
          <RotateCcw aria-hidden />
          {b.reset}
        </button>
      )}
    </Tarjeta>
  );
}
