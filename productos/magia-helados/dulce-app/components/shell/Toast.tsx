"use client";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { cx } from "@dulce/lib/cx";

const ContextoToast = createContext<(mensaje: string) => void>(() => {});

/** Mensajitos cortos abajo de la pantalla ("¡Guardado!", "¡Copiado!"…) */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [mensaje, setMensaje] = useState("");
  const [visible, setVisible] = useState(false);
  const temporizador = useRef<number | undefined>(undefined);

  const mostrar = useCallback((m: string) => {
    setMensaje(m);
    setVisible(true);
    window.clearTimeout(temporizador.current);
    temporizador.current = window.setTimeout(() => setVisible(false), 2600);
  }, []);

  return (
    <ContextoToast.Provider value={mostrar}>
      {children}
      <div
        role="status"
        aria-live="polite"
        data-toast
        className={cx(
          "pointer-events-none fixed bottom-[calc(84px+env(safe-area-inset-bottom))] left-1/2 z-[200] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-pill bg-tinta px-[1.2rem] py-3 text-center text-[.92rem] font-medium text-fondo shadow-[0_12px_30px_-12px_rgb(0_0_0/.5)] print:hidden",
          "transition-[opacity,translate] duration-200 ease-salida lg:bottom-6 lg:left-[calc(50%+134px)]",
          visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        )}
      >
        {mensaje}
      </div>
    </ContextoToast.Provider>
  );
}

export const useToast = () => useContext(ContextoToast);
