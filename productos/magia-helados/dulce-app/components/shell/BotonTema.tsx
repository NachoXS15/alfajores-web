"use client";
import { Moon, Sun } from "lucide-react";
import { useStore } from "@dulce/lib/store";
import { boton, botonIcono } from "../ui/estilos";

/** Interruptor de modo noche / día (cambia en el mismo toque, sin esperar a React) */
export function BotonTema({ conTexto }: { conTexto?: boolean }) {
  const [tema, setTema] = useStore("tema");
  const oscuro = tema === "oscuro";
  const cambiar = () => {
    const nuevo = oscuro ? "claro" : "oscuro";
    document.documentElement.dataset.tema = nuevo;
    setTema(nuevo);
  };
  const Ico = oscuro ? Sun : Moon;
  if (conTexto) {
    return (
      <button type="button" className={boton({ v: "sec", chico: true }) + " flex-1"} onClick={cambiar} aria-label="Cambiar modo noche o día">
        <Ico aria-hidden />
        {oscuro ? "Modo día" : "Modo noche"}
      </button>
    );
  }
  return (
    <button type="button" className={botonIcono()} onClick={cambiar} aria-label={oscuro ? "Pasar a modo día" : "Pasar a modo noche"}>
      <Ico aria-hidden />
    </button>
  );
}
