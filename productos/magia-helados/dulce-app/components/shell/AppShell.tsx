"use client";
import { useEffect, type ReactNode } from "react";
import { useAhora } from "@dulce/hooks/useAhora";
import { sonarAlarma } from "@dulce/lib/navegador";
import { useStore } from "@dulce/lib/store";
import type { CapIndice } from "@dulce/lib/tipos";
import { ProveedorCapitulos } from "../datos/Contextos";
import { Bienvenida } from "./Bienvenida";
import { Cabecera } from "./Cabecera";
import { Lateral, NavInferior } from "./Navegacion";
import { ToastProvider, useToast } from "./Toast";

/**
 * Estructura de la app: bienvenida, barra lateral, barra superior, contenido y barra inferior.
 * El contenido cambia al instante al navegar (sin animación de entrada que demore la pantalla).
 */
export function AppShell({ capitulos, children }: { capitulos: CapIndice[]; children: ReactNode }) {
  return (
    <ProveedorCapitulos capitulos={capitulos}>
      <ToastProvider>
        <Tema />
        <Alarma />
        <Bienvenida />
        <Lateral />
        <div className="min-h-screen pb-[calc(68px+env(safe-area-inset-bottom)+1.2rem)] lg:ml-[268px] lg:pb-10 print:m-0 print:p-0">
          <Cabecera />
          <main id="vista" tabIndex={-1} className="mx-auto max-w-[1040px] px-4 pt-[1.3rem] pb-4 outline-none lg:p-8">
            {children}
          </main>
        </div>
        <NavInferior />
      </ToastProvider>
    </ProveedorCapitulos>
  );
}

/** Mantiene el modo noche/día al día (por ejemplo, después de restaurar una copia) */
function Tema() {
  const [tema] = useStore("tema");
  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", tema === "oscuro" ? "#161113" : "#8c2f47");
  }, [tema]);
  return null;
}

/** Avisa cuando termina el temporizador, estés en la pantalla que estés */
function Alarma() {
  const [timer, setTimer] = useStore("timer");
  const toast = useToast();
  const activo = !!timer && !timer.avisado && timer.pausa == null;
  const ahora = useAhora(activo);
  useEffect(() => {
    if (!timer || timer.avisado || timer.pausa != null) return;
    if (timer.fin - ahora <= 0) {
      setTimer({ ...timer, avisado: true });
      sonarAlarma();
      toast("¡Tiempo! " + (timer.titulo || "Revisá tu helado"));
    }
  }, [ahora, timer, setTimer, toast]);
  return null;
}
