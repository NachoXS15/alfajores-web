"use client";
import { IceCreamCone, SlidersHorizontal, Timer } from "lucide-react";
import { Link } from "@dulce/lib/enlaces";
import { useRouter } from "@dulce/lib/enlaces";
import { useAhora } from "@dulce/hooks/useAhora";
import { useProgreso } from "@dulce/hooks/useProgreso";
import { fmtTiempo } from "@dulce/lib/formato";
import { useStore } from "@dulce/lib/store";
import { Barra } from "../ui/Basicos";
import { botonIcono } from "../ui/estilos";
import { BotonTema } from "./BotonTema";

/** Barra superior: logo, temporizador activo, modo noche, ajustes y avance general */
export function Cabecera() {
  const p = useProgreso();
  return (
    <header className="sticky top-0 z-30 border-b border-linea bg-fondo lg:flex lg:flex-row-reverse lg:items-center print:hidden">
      <div className="flex min-h-[60px] items-center gap-[.4rem] py-[.35rem] pr-[.6rem] pl-4 lg:min-h-16 lg:py-[.4rem] lg:pr-[1.2rem] lg:pl-0">
        <Link href="/" className="flex items-center gap-2 font-titulo text-[1.55rem] font-bold text-acento-txt no-underline lg:hidden">
          <IceCreamCone className="size-7" aria-hidden />
          Dulce app
        </Link>
        <span className="ml-auto" aria-hidden="true" />
        <PildoraTimer />
        <BotonTema />
        <Link href="/ajustes" className={botonIcono() + " lg:hidden"} aria-label="Ajustes">
          <SlidersHorizontal aria-hidden />
        </Link>
      </div>
      <div className="flex items-center gap-[.7rem] px-4 pb-[.55rem] lg:flex-1 lg:pr-4 lg:pb-0 lg:pl-8" title="Tu avance: capítulos completados y recetas preparadas">
        <span data-avance className="min-w-[78px] text-[.74rem] font-semibold whitespace-nowrap text-suave">Tu avance {p.pct}%</span>
        <div className="flex flex-1" role="progressbar" aria-label="Avance general" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p.pct}>
          <Barra pct={p.pct} />
        </div>
      </div>
    </header>
  );
}

/** Píldora con el temporizador en marcha (visible desde cualquier pantalla) */
function PildoraTimer() {
  const [timer] = useStore("timer");
  const activo = !!timer && !timer.avisado;
  const ahora = useAhora(activo);
  const router = useRouter();
  if (!activo || !timer) return null;
  const restante = timer.pausa != null ? timer.pausa : timer.fin - ahora;
  return (
    <button
      type="button"
      data-pildora
      onClick={() => router.push("/aprender/" + (timer.cap || "como-usar"))}
      aria-label="Ver el temporizador"
      className="inline-flex min-h-12 items-center gap-[.35rem] rounded-pill bg-acento px-[.8rem] py-[.2rem] text-[.9rem] font-semibold text-white tabular-nums"
    >
      <Timer className="size-[18px]" aria-hidden />
      <span>
        {timer.pausa != null ? "⏸ " : ""}
        {fmtTiempo(restante)}
      </span>
    </button>
  );
}
