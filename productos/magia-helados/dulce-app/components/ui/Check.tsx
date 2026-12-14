"use client";
import { Check as IconoCheck } from "lucide-react";
import { useStore } from "@dulce/lib/store";
import { cx } from "@dulce/lib/cx";

/** Casilla visual: la tilde aparece con opacity/scale (barato de animar) */
function Caja() {
  return (
    <span className="mt-px grid size-6 flex-none place-items-center rounded-lg border-2 border-principal-2 transition-colors duration-150 peer-checked:border-acento peer-checked:bg-acento peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-acento-txt peer-checked:[&>svg]:scale-100 peer-checked:[&>svg]:opacity-100">
      <IconoCheck aria-hidden strokeWidth={3} className="size-[15px] scale-50 text-white opacity-0 transition-[opacity,scale] duration-150" />
    </span>
  );
}

function Casilla({ on, onCambio, texto, sub, num, className }: { on: boolean; onCambio: (v: boolean) => void; texto: string; sub?: string; num?: number; className?: string }) {
  return (
    <label
      className={cx(
        "relative flex min-h-12 cursor-pointer items-start gap-3 rounded-[14px] border px-[.85rem] py-[.65rem] transition-colors duration-150",
        on ? "border-transparent bg-acento-suave" : "border-linea bg-superficie",
        className,
      )}
    >
      <input type="checkbox" className="peer sr-only" checked={on} onChange={(e) => onCambio(e.target.checked)} />
      <Caja />
      {num != null && <span className="w-5 flex-none text-center font-titulo text-[1.3rem] leading-[1.2] font-bold text-acento-txt">{num}</span>}
      <span className="flex-1">
        <span className={on ? "line-through decoration-suave opacity-80" : undefined}>{texto}</span>
        {sub ? <small className="mt-[.1rem] block text-[.84rem] leading-[1.4] text-suave">{sub}</small> : null}
      </span>
    </label>
  );
}

/** Casilla tildable con texto (queda guardada) */
export function Check({ lista, i, texto, sub, num, onTildar }: { lista: string; i: number; texto: string; sub?: string; num?: number; onTildar?: (marcada: boolean, total: number) => void }) {
  const [checks, setChecks] = useStore("checks");
  const marcadas = checks[lista] ?? [];
  const on = marcadas.includes(i);
  const cambiar = (v: boolean) => {
    const nuevas = v ? [...marcadas.filter((x) => x !== i), i] : marcadas.filter((x) => x !== i);
    setChecks({ ...checks, [lista]: nuevas });
    onTildar?.(v, nuevas.length);
  };
  return <Casilla on={on} onCambio={cambiar} texto={texto} sub={sub} num={num} />;
}

/** Casilla simple controlada (no guarda nada por su cuenta) */
export function Tilde({ marcada, onCambio, texto, sub }: { marcada: boolean; onCambio: (v: boolean) => void; texto: string; sub?: string }) {
  return <Casilla on={marcada} onCambio={onCambio} texto={texto} sub={sub} className="mb-[.9rem]" />;
}

export const listaChecks = "flex flex-col gap-[.45rem]";
