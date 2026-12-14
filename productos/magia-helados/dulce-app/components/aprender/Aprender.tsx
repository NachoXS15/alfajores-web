"use client";
import { Check } from "lucide-react";
import { Link } from "@dulce/lib/enlaces";
import { cx } from "@dulce/lib/cx";
import { useStore } from "@dulce/lib/store";
import { useCapitulos } from "../datos/Contextos";
import { Barra, Cabeza, Tarjeta } from "../ui/Basicos";
import { cont, grilla2 } from "../ui/estilos";

/** Índice de capítulos */
export function Aprender() {
  const [caps] = useStore("caps");
  const capitulos = useCapitulos();
  const hechos = capitulos.filter((c) => caps.includes(c.id)).length;
  return (
    <>
      <Cabeza ceja="Aprender" titulo="Los capítulos del libro" bajada="Cada capítulo trae tarjetas, ejercicios y listas para hacer. Marcalo como completado al terminar." />
      <Tarjeta>
        <div className={cont + " mb-0!"}>
          <b>
            {hechos} de {capitulos.length} completados
          </b>
          <Barra pct={(hechos / (capitulos.length || 1)) * 100} className="max-w-40" />
        </div>
      </Tarjeta>
      <div className={grilla2}>
        {capitulos.map((c, i) => {
          const ok = caps.includes(c.id);
          return (
            <Link
              key={c.id}
              href={"/aprender/" + c.id}
              className="flex w-full items-start gap-[.85rem] rounded-tarjeta border border-linea bg-superficie px-4 py-[.95rem] text-left text-tinta no-underline shadow-[var(--sombra)] transition-[border-color,scale] duration-150 hover:border-acento-txt active:scale-[.99]"
            >
              <span className={cx("grid size-[46px] flex-none place-items-center rounded-[14px] font-titulo text-[1.35rem] font-bold", ok ? "bg-acento text-white" : "bg-acento-suave text-acento-txt")}>
                {ok ? <Check className="size-5" strokeWidth={2.6} aria-label="completado" /> : i + 1}
              </span>
              <span className="flex-1">
                <span className="block text-[1.02rem] leading-[1.3] font-semibold">{c.titulo}</span>
                <span className="mt-[.15rem] mb-[.45rem] block text-[.86rem] leading-[1.4] text-suave">{c.kicker}</span>
                <span className="block text-[.86rem] leading-[1.4] text-suave">{c.bajada}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
