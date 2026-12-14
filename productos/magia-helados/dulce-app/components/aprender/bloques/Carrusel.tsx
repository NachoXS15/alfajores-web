"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cx } from "@dulce/lib/cx";
import type { Bloque } from "@dulce/lib/tipos";
import { botonIcono, h2 } from "../../ui/estilos";

/** Carrusel de lecciones: se desliza con el dedo (scroll nativo, fluido) o con las flechas */
export function Carrusel({ b }: { b: Extract<Bloque, { t: "carrusel" }> }) {
  const pista = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState(0);

  useEffect(() => {
    const p = pista.current;
    if (!p || !("IntersectionObserver" in window)) return;
    const items = Array.from(p.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (ents) =>
        ents.forEach((en) => {
          if (en.isIntersecting && en.intersectionRatio > 0.6) setActual(items.indexOf(en.target as HTMLElement));
        }),
      { root: p, threshold: [0.6] },
    );
    items.forEach((it) => io.observe(it));
    return () => io.disconnect();
  }, []);

  const mover = (dir: number) => {
    const p = pista.current;
    const it = p?.firstElementChild as HTMLElement | null;
    if (p && it) p.scrollBy({ left: (it.offsetWidth + 12) * dir, behavior: "smooth" });
  };
  const irA = (i: number) => {
    const p = pista.current;
    const it = p?.children[i] as HTMLElement | undefined;
    if (p && it) p.scrollTo({ left: it.offsetLeft - p.offsetLeft, behavior: "smooth" });
  };

  return (
    <section className="mb-[1.2rem]" data-carrusel>
      <h2 className={h2}>{b.titulo}</h2>
      <div ref={pista} className="sin-barra flex snap-x snap-mandatory gap-3 overflow-x-auto px-[.1rem] pt-[.2rem] pb-4">
        {b.items.map(([t, x], i) => (
          <article key={i} className="flex-[0_0_86%] snap-start rounded-tarjeta border border-linea bg-superficie px-[1.15rem] py-[1.2rem] shadow-[var(--sombra)] md:basis-[46%]">
            <span className="font-titulo text-[2.4rem] leading-none font-bold text-acento-txt opacity-85">{b.numerado ? String(i + 1).padStart(2, "0") : "·"}</span>
            <h4 className="mt-[.4rem] mb-[.35rem] font-texto text-[1.05rem] font-semibold">{t}</h4>
            <p className="m-0 text-[.95rem] text-suave">{x}</p>
          </article>
        ))}
      </div>
      <div className="flex items-center justify-between gap-[.6rem]">
        <button type="button" className={botonIcono()} aria-label="Anterior" onClick={() => mover(-1)}>
          <ChevronLeft aria-hidden />
        </button>
        <div className="flex flex-wrap">
          {b.items.map((_, i) => (
            <button key={i} type="button" data-punto={i === actual ? "activo" : undefined} aria-label={`Ir a ${i + 1}`} onClick={() => irA(i)} className="grid min-h-12 w-[30px] place-items-center">
              <i className={cx("block h-2 rounded-full transition-[width,background-color] duration-150", i === actual ? "w-[22px] bg-acento" : "w-2 bg-principal-2")} />
            </button>
          ))}
        </div>
        <button type="button" className={botonIcono()} aria-label="Siguiente" onClick={() => mover(1)}>
          <ChevronRight aria-hidden />
        </button>
      </div>
    </section>
  );
}
