"use client";
import { Check, Heart, Search, SearchX } from "lucide-react";
import { Link } from "@dulce/lib/enlaces";
import { memo, useDeferredValue, useMemo, useState } from "react";
import { FILTROS_RECETAS, MODULOS } from "@dulce/data/constantes";
import { cx } from "@dulce/lib/cx";
import { normal } from "@dulce/lib/formato";
import { useStore } from "@dulce/lib/store";
import type { RecetaIndice } from "@dulce/lib/tipos";
import { Cabeza, Vacio } from "../ui/Basicos";
import { chicoSuave, chip, entrada, etq, filaChips } from "../ui/estilos";

function pasaFiltro(r: RecetaIndice, f: string, hechas: number[], favs: number[]): boolean {
  if (/^m\d$/.test(f)) return r.m === +f[1];
  if (f === "fav") return favs.includes(r.n);
  if (f === "hechas") return hechas.includes(r.n);
  if (f === "pend") return !hechas.includes(r.n);
  if (f === "sinleche") return !r.al.includes("leche");
  if (f === "singluten") return !r.al.includes("gluten");
  if (f === "sinhuevo") return !r.al.includes("huevo");
  return true;
}

/** Las 60 recetas con buscador y filtros */
export function Recetario({ recetas }: { recetas: RecetaIndice[] }) {
  const [hechas] = useStore("hechas");
  const [favs] = useStore("favs");
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("todas");
  // El campo responde a cada tecla; la lista se filtra apenas hay un respiro
  const q = useDeferredValue(normal(busqueda.trim()));

  const lista = useMemo(
    () => recetas.filter((r) => pasaFiltro(r, filtro, hechas, favs) && (!q || r.q.includes(q))),
    [recetas, q, filtro, hechas, favs],
  );

  return (
    <>
      <Cabeza ceja="Recetario" titulo="Las 60 recetas" bajada="Buscá, marcá las que ya hiciste y calculá su costo con un toque." />
      <div className="relative mb-[.8rem]">
        <Search aria-hidden className="pointer-events-none absolute top-1/2 left-[.9rem] size-[22px] -translate-y-1/2 text-suave" />
        <input
          type="search"
          id="r-q"
          placeholder="Buscar sabor o ingrediente…"
          aria-label="Buscar receta"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className={cx(entrada, "rounded-pill! bg-superficie! pl-[2.7rem]")}
        />
      </div>
      <div className={filaChips}>
        {FILTROS_RECETAS.map(([v, t]) => (
          <button key={v} type="button" className={chip(filtro === v)} aria-pressed={filtro === v} onClick={() => setFiltro(v)}>
            {t}
          </button>
        ))}
      </div>
      <p className={chicoSuave} id="r-cuenta">
        {lista.length} {lista.length === 1 ? "receta" : "recetas"}
      </p>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {lista.length ? (
          lista.map((r) => <TarjetaReceta key={r.n} r={r} hecha={hechas.includes(r.n)} fav={favs.includes(r.n)} />)
        ) : (
          <Vacio icono={SearchX}>No encontré recetas con esa búsqueda.</Vacio>
        )}
      </div>
    </>
  );
}

/* Tarjeta de receta (memo: al buscar o filtrar solo se dibujan las que cambian) */
const TarjetaReceta = memo(function TarjetaReceta({ r, hecha, fav }: { r: RecetaIndice; hecha: boolean; fav: boolean }) {
  return (
    <Link
      href={"/recetas/" + r.n}
      data-receta={r.n}
      className="flex w-full items-start gap-[.85rem] rounded-tarjeta border border-linea bg-superficie px-4 py-[.95rem] text-left text-tinta no-underline shadow-[var(--sombra)] transition-[border-color,scale] duration-150 hover:border-acento-txt active:scale-[.99]"
    >
      <span
        className={cx(
          "grid size-[46px] flex-none place-items-center rounded-[14px] font-titulo text-[1.35rem] font-bold",
          hecha ? "bg-acento text-white" : "bg-acento-suave text-acento-txt",
        )}
      >
        {hecha ? <Check className="size-5" strokeWidth={2.6} aria-label="hecha" /> : r.n}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[1.02rem] leading-[1.3] font-semibold">
          {r.n}. {r.t}
        </span>
        <span className="mt-[.15rem] mb-[.45rem] block text-[.86rem] leading-[1.4] text-suave">{r.d}</span>
        <span className="flex flex-wrap gap-[.3rem]">
          <span className={etq("acento")}>{MODULOS[r.m]}</span>
          <span className={etq()}>{r.dif}</span>
          <span className={etq()}>{r.rinde}</span>
        </span>
      </span>
      {fav && <Heart className="ml-auto flex-none fill-current text-acento-txt" aria-label="favorita" />}
    </Link>
  );
});
