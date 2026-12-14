"use client";
import { Calculator, Check as IconoCheck, ChevronLeft, ChevronRight, Heart, IceCreamCone } from "lucide-react";
import { Link } from "@dulce/lib/enlaces";
import { MODULOS } from "@dulce/data/constantes";
import { useCalculadora } from "@dulce/hooks/useCalculadora";
import { useStore } from "@dulce/lib/store";
import type { Receta, RecetaVecina } from "@dulce/lib/tipos";
import { Tarjeta } from "../ui/Basicos";
import { AreaTexto } from "../ui/Campos";
import { Check, listaChecks } from "../ui/Check";
import { boton, ceja, chicoSuave, cont, etq, filaBotones, grilla2, h2, miniTitulo } from "../ui/estilos";
import { useToast } from "../shell/Toast";

/** Una receta completa: datos, ingredientes y pasos para tildar, recuadro y anotaciones */
export function DetalleReceta({ r, ant, sig }: { r: Receta; ant?: RecetaVecina; sig?: RecetaVecina }) {
  const n = r.n;
  const [hechas, setHechas] = useStore("hechas");
  const [favs, setFavs] = useStore("favs");
  const [notas, setNotas] = useStore("notas");
  const [checks, setChecks] = useStore("checks");
  const { costear, escalar } = useCalculadora();
  const toast = useToast();
  const hecha = hechas.includes(n);
  const fav = favs.includes(n);

  const alternarHecha = () => {
    setHechas(hecha ? hechas.filter((x) => x !== n) : [...hechas, n]);
    if (!hecha) toast("¡Lo hiciste! Esa es la verdadera magia.");
  };
  const desmarcar = (lista: string) => {
    const copia = { ...checks };
    delete copia[lista];
    setChecks(copia);
  };

  const datos: [string, string, string][] = [
    ["Preparación", r.prep[0], r.prep[1]],
    ["Congelación", r.cong[0], r.cong[1]],
    ["Rinde", r.rinde[0], r.rinde[1]],
    ["Dificultad", r.dif, r.al.length ? "ver alérgenos" : "sin alérgenos principales"],
  ];

  return (
    <>
      <Link href="/recetas" className={boton({ v: "linea", chico: true }) + " mb-4"}>
        <ChevronLeft aria-hidden />
        Recetario
      </Link>
      <div className="flex items-start gap-4">
        <span className="grid size-16 flex-none place-items-center rounded-[18px] bg-linear-135 from-acento to-acento-claro font-titulo text-[1.9rem] font-bold text-white">{r.n}</span>
        <div>
          <p className={ceja + " mb-[.3rem]!"}>
            Módulo {r.m} · {MODULOS[r.m]}
          </p>
          <h1 className="text-[clamp(2rem,6vw,2.6rem)] font-bold">{r.t}</h1>
          <p className="mt-[.35rem] mb-0 max-w-[62ch] text-[1.05rem] text-suave">{r.d}</p>
        </div>
      </div>

      <div className="my-4 grid grid-cols-2 gap-[.6rem] md:grid-cols-4">
        {datos.map(([titulo, valor, nota]) => (
          <div key={titulo} className="rounded-[14px] border border-linea bg-superficie px-[.8rem] py-[.6rem]">
            <small className="block text-[.72rem] font-semibold tracking-[.08em] text-suave uppercase">{titulo}</small>
            <b className="block text-[1.05rem]">{valor}</b>
            <em className="block text-[.8rem] text-suave not-italic">{nota}</em>
          </div>
        ))}
      </div>

      {r.al.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-[.3rem]">
          {r.al.map((a) => (
            <span key={a} className={etq(a === "alcohol" ? "alerta" : undefined)}>
              {a === "alcohol" ? "Contiene alcohol" : "Contiene " + a}
            </span>
          ))}
        </div>
      )}

      <div className={filaBotones + " mb-[1.3rem]"}>
        <button type="button" className={boton({ v: hecha ? "primario" : "sec" })} onClick={alternarHecha}>
          <IconoCheck aria-hidden />
          {hecha ? "¡La hice!" : "Marcar como hecha"}
        </button>
        <button type="button" className={boton({ v: "sec" })} aria-pressed={fav} onClick={() => setFavs(fav ? favs.filter((x) => x !== n) : [...favs, n])}>
          <Heart aria-hidden className={fav ? "fill-current" : undefined} />
          {fav ? "Favorita" : "Guardar"}
        </button>
        <button type="button" className={boton({ v: "linea" })} onClick={() => costear(r)}>
          <Calculator aria-hidden />
          Calcular costo
        </button>
        <button type="button" className={boton({ v: "linea" })} onClick={() => escalar(n)}>
          <IceCreamCone aria-hidden />
          Porciones
        </button>
      </div>

      <div className={grilla2}>
        <Tarjeta>
          <div className={cont}>
            <h2 className={h2 + " mb-0!"}>Ingredientes</h2>
            <button type="button" className={boton({ v: "linea", chico: true })} onClick={() => desmarcar("ing-" + n)}>
              Desmarcar
            </button>
          </div>
          <p className={chicoSuave}>Tocá cada uno cuando lo tengas pesado.</p>
          <div className={listaChecks}>
            {r.ing.map((t, i) => (
              <Check key={i} lista={"ing-" + n} i={i} texto={t} />
            ))}
          </div>
        </Tarjeta>
        <Tarjeta>
          <div className={cont}>
            <h2 className={h2 + " mb-0!"}>Preparación</h2>
            <button type="button" className={boton({ v: "linea", chico: true })} onClick={() => desmarcar("pas-" + n)}>
              Desmarcar
            </button>
          </div>
          <p className={chicoSuave}>Marcá cada paso a medida que avanzás.</p>
          <div className={listaChecks}>
            {r.pasos.map((t, i) => (
              <Check key={i} lista={"pas-" + n} i={i} texto={t} num={i + 1} />
            ))}
          </div>
        </Tarjeta>
      </div>

      <div className="mb-4 grid gap-3 md:grid-cols-3">
        {(
          [
            ["Secreto", r.sec],
            ["Conservación", r.cons],
            ["Presentación y venta", r.venta],
          ] as const
        ).map(([t, x]) => (
          <div key={t} className="rounded-2xl bg-acento-suave px-4 py-[.9rem]">
            <h4 className={miniTitulo}>{t}</h4>
            <p className="m-0 text-[.95rem]">{x}</p>
          </div>
        ))}
      </div>

      <Tarjeta>
        <h2 className={h2}>Mis anotaciones</h2>
        <p className={chicoSuave}>Como en los márgenes del libro: qué cambiaste, cómo salió, a quién se lo vendiste.</p>
        <AreaTexto placeholder="Escribí tus notas…" aria-label="Mis anotaciones" value={notas[n] ?? ""} onChange={(e) => setNotas({ ...notas, [n]: e.target.value })} />
      </Tarjeta>
      <p className={chicoSuave}>Los tiempos y rendimientos son orientativos: dependen de tu freezer, de la máquina, de la temperatura de tu cocina y de los ingredientes.</p>

      <div className="mt-[1.2rem] flex justify-between gap-[.6rem]">
        {ant ? (
          <Link href={"/recetas/" + ant.n} className={boton({ v: "sec", chico: true })}>
            <ChevronLeft aria-hidden />
            {ant.n}. {ant.t}
          </Link>
        ) : (
          <span />
        )}
        {sig && (
          <Link href={"/recetas/" + sig.n} className={boton({ v: "sec", chico: true })}>
            {sig.n}. {sig.t}
            <ChevronRight aria-hidden />
          </Link>
        )}
      </div>
    </>
  );
}
