"use client";
import { ArrowRight, Calculator, Copy } from "lucide-react";
import { Link } from "@dulce/lib/enlaces";
import { useCalculadora } from "@dulce/hooks/useCalculadora";
import { copiarTexto } from "@dulce/lib/navegador";
import type { Bloque } from "@dulce/lib/tipos";
import { Tarjeta } from "../../ui/Basicos";
import { boton, botonIcono, h2, miniTitulo, tabla, tablaEnv } from "../../ui/estilos";
import { useToast } from "../../shell/Toast";

type De<T extends Bloque["t"]> = Extract<Bloque, { t: T }>;

/** Botón opcional al pie de un bloque */
function BotonPie({ boton: b }: { boton?: [string, string] }) {
  if (!b) return null;
  return (
    <Link href={b[1]} className={boton({ v: "linea", chico: true }) + " mt-[.6rem]"}>
      {b[0]}
      <ArrowRight aria-hidden />
    </Link>
  );
}

/** Cita destacada con barra lateral */
export function Cita({ b }: { b: De<"cita"> }) {
  return (
    <blockquote className="mb-4 rounded-r-tarjeta border-l-4 border-acento bg-superficie py-4 pr-[1.2rem] pl-[1.4rem] shadow-[var(--sombra)]">
      <p className="m-0 font-titulo text-[1.35rem] leading-[1.3] font-semibold italic">“{b.txt}”</p>
      {b.autor && <footer className="mt-2 text-[.8rem] text-suave">— {b.autor}</footer>}
    </blockquote>
  );
}

export function Texto({ b }: { b: De<"texto"> }) {
  return (
    <Tarjeta>
      {b.titulo && <h2 className={h2}>{b.titulo}</h2>}
      {b.parrafos.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <BotonPie boton={b.boton} />
    </Tarjeta>
  );
}

export function Dato({ b }: { b: De<"dato"> }) {
  return (
    <div className="mb-4 rounded-tarjeta bg-principal px-[1.15rem] py-4">
      <h4 className={miniTitulo}>{b.titulo}</h4>
      <p className="m-0">{b.txt}</p>
      <BotonPie boton={b.boton} />
    </div>
  );
}

export function BotonBloque({ b }: { b: De<"boton"> }) {
  const { cargarEjemplo } = useCalculadora();
  return (
    <div className="-mt-[.2rem] mb-[1.2rem]">
      {b.accion === "ejemplo-libro" ? (
        <button type="button" className={boton()} onClick={cargarEjemplo}>
          <Calculator aria-hidden />
          {b.txt}
        </button>
      ) : (
        <Link href={b.ir ?? "/calculadora"} className={boton()}>
          <Calculator aria-hidden />
          {b.txt}
        </Link>
      )}
    </div>
  );
}

export function Tabla({ b }: { b: De<"tabla"> }) {
  return (
    <Tarjeta>
      <h2 className={h2}>{b.titulo}</h2>
      <div className={tablaEnv}>
        <table className={tabla}>
          <thead>
            <tr>
              {b.cabeza.map((x) => (
                <th key={x}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.filas.map((f, i) => (
              <tr key={i}>
                {f.map((x, j) => (
                  <td key={j} className={j === 0 ? "font-semibold" : undefined}>
                    {x}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <BotonPie boton={b.boton} />
    </Tarjeta>
  );
}

/** Frases listas para copiar */
export function Copiar({ b }: { b: De<"copiar"> }) {
  const toast = useToast();
  return (
    <Tarjeta>
      <h2 className={h2}>{b.titulo}</h2>
      {b.items.map((x) => (
        <div key={x} className="mb-2 flex items-center gap-[.8rem] rounded-[14px] border border-linea bg-superficie px-[.85rem] py-[.7rem]">
          <span className="min-w-0 flex-1">“{x}”</span>
          <button
            type="button"
            className={botonIcono()}
            aria-label="Copiar frase"
            onClick={async () => toast((await copiarTexto(x)) ? "¡Copiado! Ya lo podés pegar." : "No se pudo copiar automáticamente.")}
          >
            <Copy aria-hidden />
          </button>
        </div>
      ))}
    </Tarjeta>
  );
}
