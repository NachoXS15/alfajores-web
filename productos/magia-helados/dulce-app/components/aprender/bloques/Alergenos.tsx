"use client";
import { Link } from "@dulce/lib/enlaces";
import { useState } from "react";
import { ALERGENOS } from "@dulce/data/constantes";
import type { Bloque } from "@dulce/lib/tipos";
import { useRecetas } from "../../datos/Contextos";
import { Tarjeta } from "../../ui/Basicos";
import { cajaPaso, chip, h2, opcion } from "../../ui/estilos";

/** Dónde aparece cada alérgeno en el recetario, con enlaces a las recetas */
export function Alergenos({ b }: { b: Extract<Bloque, { t: "alergenos" }> }) {
  const recetasTodas = useRecetas();
  const [elegido, setElegido] = useState<number | null>(null);
  const a = elegido != null ? ALERGENOS[elegido] : null;
  const recetas = a ? recetasTodas.filter((r) => r.al.includes(a[0])) : [];
  return (
    <Tarjeta>
      <h2 className={h2}>{b.titulo}</h2>
      <p className="text-suave">Tocá un alérgeno para ver dónde aparece.</p>
      <div className="mb-[.6rem] flex flex-wrap gap-2">
        {ALERGENOS.map(([, nombre], i) => (
          <button key={i} type="button" data-opcion className={opcion(elegido === i ? "elegida" : undefined)} aria-pressed={elegido === i} onClick={() => setElegido(i)}>
            {nombre}
          </button>
        ))}
      </div>
      {a && (
        <div className={cajaPaso} data-alergeno>
          <h4 className="mb-[.35rem] font-texto text-[1.1rem] font-semibold">{a[1]}</h4>
          <p>{a[2]}</p>
          {recetas.length > 0 && (
            <div className="flex flex-wrap gap-[.3rem]">
              {recetas.map((r) => (
                <Link key={r.n} href={"/recetas/" + r.n} prefetch={false} className={chip()}>
                  {r.n}. {r.t}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </Tarjeta>
  );
}
