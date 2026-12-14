"use client";
import { useEffect, useRef, useState } from "react";
import { cx } from "@dulce/lib/cx";
import { useStore } from "@dulce/lib/store";
import { boton } from "../ui/estilos";

/* Bochas decorativas de fondo (solo transform: el celular las mueve sin esfuerzo) */
const BOCHAS = [
  "size-[180px] bg-[#e58fa5] -left-[50px] top-[12%] [animation-delay:-2s]",
  "size-[120px] bg-[#f3d9c6] -right-[30px] top-[20%]",
  "size-[240px] bg-[#d9a7b4] right-[12%] -bottom-[110px] [animation-delay:-4s]",
  "size-[90px] bg-acento left-[14%] bottom-[10%] opacity-25! [animation-delay:-6s]",
];

/*
 * Pantalla de bienvenida.
 * El botón "Empezar" es una etiqueta que marca un checkbox: la bienvenida se cierra con CSS
 * aunque el JavaScript todavía no haya cargado (blindaje para celulares lentos).
 * Se va en 280 ms y después se desmonta, así sus animaciones dejan de consumir batería.
 */
export function Bienvenida() {
  const [nombre, setNombre] = useStore("nombre");
  const [visto, setVisto] = useStore("visto");
  const [oculta, setOculta] = useState(false);
  const [fuera, setFuera] = useState(false);
  const campo = useRef<HTMLInputElement>(null);
  const check = useRef<HTMLInputElement>(null);

  const entrar = () => {
    const v = campo.current?.value.trim();
    if (v) setNombre(v);
    setVisto(true);
    if (check.current) check.current.checked = true;
    setOculta(true);
    window.setTimeout(() => {
      setFuera(true);
      document.getElementById("vista")?.focus({ preventScroll: true });
    }, 300);
  };

  // Si tocó "Empezar" antes de que cargara el JavaScript, la bienvenida ya se cerró con CSS:
  // al hidratar, se guarda igual que si hubiera tocado ahora.
  useEffect(() => {
    if (check.current?.checked) entrar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <input ref={check} type="checkbox" id="bv-ok" className="peer sr-only" defaultChecked={false} onChange={entrar} tabIndex={-1} aria-hidden="true" />
      {!fuera && (
        <div
          role="dialog"
          aria-label="Bienvenida"
          aria-hidden={oculta || undefined}
          className={cx(
            "fixed inset-0 z-[100] grid place-items-center overflow-hidden p-6 print:hidden",
            "bg-[radial-gradient(120%_90%_at_50%_0%,#f6efed_0%,#e8ddd9_60%,#dccbc5_100%)] dark:bg-[radial-gradient(120%_90%_at_50%_0%,#2b2125_0%,#1d1619_60%,#161113_100%)]",
            "transition-[translate,visibility] duration-[280ms] ease-salida peer-checked:invisible peer-checked:-translate-y-[105%] peer-checked:[&_*]:animate-none",
            oculta && "invisible -translate-y-[105%]",
          )}
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {BOCHAS.map((c) => (
              <span key={c} className={cx("absolute animate-flotar rounded-full opacity-55", c)} />
            ))}
          </div>
          <div className="relative max-w-[520px] text-center">
            <div className="animate-aparecer">
              <svg className="mx-auto mb-4 block size-[84px] animate-girar" viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="32" cy="22" r="13" fill="#e58fa5" />
                <circle cx="23" cy="27" r="9" fill="#f3d9c6" />
                <circle cx="41" cy="27" r="9" fill="#d9a7b4" />
                <path d="M17 32h30L33.6 59a1.8 1.8 0 0 1-3.2 0z" fill="#d9a46a" />
                <path d="M22 38l16 9M42 38l-15 12M26 44l9 5" stroke="#b9834d" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="32" cy="9.5" r="3" fill="#8c2f47" />
              </svg>
              <p className="mb-[.6rem] text-[.8rem] font-semibold tracking-[.28em] text-acento-txt uppercase">Emprende Dulce</p>
              <h1 className="text-[clamp(3.4rem,12vw,5.4rem)] leading-[.95] font-bold text-acento-txt">Dulce app</h1>
              <p className="mx-auto mt-[1.2rem] mb-[1.6rem] max-w-[26ch] font-titulo text-[clamp(1.3rem,4.6vw,1.7rem)] leading-[1.3] font-semibold text-tinta italic">
                “Las cosas grandes no se hacen de golpe: se hacen de a una bocha por vez.”
                <small className="mt-2 block font-texto text-[.78rem] font-medium tracking-[.08em] text-suave not-italic">— La magia de los helados</small>
              </p>
            </div>
            {!visto && (
              <label className="mx-auto mb-4 block max-w-[300px]">
                <span className="sr-only">Tu nombre</span>
                <input
                  ref={campo}
                  type="text"
                  autoComplete="given-name"
                  placeholder="¿Cómo te llamás? (opcional)"
                  maxLength={30}
                  onKeyDown={(e) => e.key === "Enter" && entrar()}
                  className="min-h-12 w-full rounded-pill border-[1.5px] border-principal-2 bg-superficie px-4 py-[.6rem] text-center text-tinta focus:border-acento-txt focus:outline-none"
                />
              </label>
            )}
            {/* Visible y tocable desde el primer instante: no depende de ninguna animación */}
            <label
              htmlFor="bv-ok"
              role="button"
              tabIndex={0}
              data-bienvenida-boton
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  entrar();
                }
              }}
              className={cx(boton(), "cursor-pointer px-[2.6rem] py-[.9rem] text-[1.1rem] shadow-[0_18px_36px_-18px_rgb(140_47_71/.8)] select-none")}
            >
              {visto ? (nombre ? `Entrar, ${nombre}` : "Entrar") : "Empezar"}
            </label>
            <p className="mt-[1.2rem] text-[.8rem] text-suave">
              {visto ? "¡Qué bueno verte de nuevo! Tu avance quedó guardado." : "Costos, precios, porciones, pedidos y las 60 recetas, en tu bolsillo."}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
