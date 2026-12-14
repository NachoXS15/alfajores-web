"use client";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useAhora } from "@dulce/hooks/useAhora";
import { fmt, fmtTiempo } from "@dulce/lib/formato";
import { prepararSonido } from "@dulce/lib/navegador";
import { useStore } from "@dulce/lib/store";
import { boton, chicoSuave, filaBotones } from "../../ui/estilos";
import { useToast } from "../../shell/Toast";

/**
 * Temporizador de un paso (sigue corriendo aunque cambies de pantalla o recargues).
 * El aviso cuando termina lo da el componente Alarma, desde cualquier pantalla.
 */
export function Temporizador({ clave, minutos, titulo, cap }: { clave: string; minutos: number; titulo: string; cap: string }) {
  const [timer, setTimer] = useStore("timer");
  const toast = useToast();
  const mio = timer?.clave === clave ? timer : null;
  const ahora = useAhora(!!mio && !mio.avisado && mio.pausa == null);
  const restante = mio ? (mio.pausa != null ? mio.pausa : mio.fin - ahora) : minutos * 60000;

  const iniciar = () => {
    prepararSonido();
    setTimer({ clave, fin: Date.now() + minutos * 60000, pausa: null, titulo, cap, avisado: false });
    toast("Temporizador en marcha: te aviso cuando termine.");
  };
  const pausar = () => mio && setTimer({ ...mio, pausa: mio.fin - Date.now() });
  const seguir = () => mio && mio.pausa != null && setTimer({ ...mio, fin: Date.now() + mio.pausa, pausa: null });
  const parar = () => setTimer(null);
  const chicoPrim = boton({ chico: true });
  const chicoSec = boton({ v: "sec", chico: true });

  return (
    <div data-timer className="mt-[.8rem] flex flex-wrap items-center gap-[.7rem] rounded-[14px] border border-dashed border-principal-2 bg-superficie p-[.8rem]">
      <b className="min-w-[110px] font-titulo text-[2.2rem] font-bold text-acento-txt tabular-nums">{mio?.avisado ? "¡Listo!" : fmtTiempo(restante)}</b>
      <div className={filaBotones}>
        {!mio && (
          <button type="button" className={chicoPrim} onClick={iniciar}>
            <Play aria-hidden />
            Iniciar
          </button>
        )}
        {mio?.avisado && (
          <button type="button" className={chicoPrim} onClick={iniciar}>
            <RotateCcw aria-hidden />
            Otra vez
          </button>
        )}
        {mio && !mio.avisado && mio.pausa == null && (
          <button type="button" className={chicoSec} onClick={pausar}>
            <Pause aria-hidden />
            Pausar
          </button>
        )}
        {mio && !mio.avisado && mio.pausa != null && (
          <button type="button" className={chicoPrim} onClick={seguir}>
            <Play aria-hidden />
            Seguir
          </button>
        )}
        {mio && !mio.avisado && (
          <button type="button" className={chicoSec} onClick={parar}>
            <RotateCcw aria-hidden />
            Reiniciar
          </button>
        )}
      </div>
      <span className={chicoSuave}>{minutos >= 60 ? `Temporizador de ${fmt(minutos / 60, 1)} h` : `Temporizador de ${minutos} min`}</span>
    </div>
  );
}
