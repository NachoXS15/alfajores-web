"use client";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@dulce/lib/store";
import { Tarjeta } from "../../ui/Basicos";
import { AreaTexto } from "../../ui/Campos";
import { chicoSuave, etiqueta, h3 } from "../../ui/estilos";

/** Pregunta de reflexión con cuadro de texto (se guarda sola) */
export function Reflexion({ b, campo }: { b: { id: string; pregunta: string; ayuda?: string }; campo?: boolean }) {
  const [textos, setTextos] = useStore("textos");
  const [guardado, setGuardado] = useState(false);
  const t = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(t.current), []);

  const escribir = (v: string) => {
    setTextos({ ...textos, [b.id]: v });
    setGuardado(true);
    window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setGuardado(false), 1500);
  };

  const area = <AreaTexto aria-label={b.pregunta} placeholder="Escribí acá… se guarda solo." value={textos[b.id] ?? ""} onChange={(e) => escribir(e.target.value)} />;

  if (campo) {
    return (
      <label className="mt-[.8rem] flex flex-col gap-[.3rem]">
        <span className={etiqueta}>{b.pregunta}</span>
        {area}
      </label>
    );
  }
  return (
    <Tarjeta>
      <h2 className={h3}>{b.pregunta}</h2>
      {b.ayuda && <p className={chicoSuave}>{b.ayuda}</p>}
      {area}
      <p className={chicoSuave + " mt-[.4rem] mb-0 min-h-[1.2em]"}>{guardado ? "Guardado ✓" : ""}</p>
    </Tarjeta>
  );
}
