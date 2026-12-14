"use client";
import { RotateCcw } from "lucide-react";
import { useStore } from "@dulce/lib/store";
import type { Bloque } from "@dulce/lib/tipos";
import { Tarjeta } from "../../ui/Basicos";
import { boton, chicoSuave, h2, opcion } from "../../ui/estilos";

function useRespuestas(id: string) {
  const [quiz, setQuiz] = useStore("quiz");
  const resp = quiz[id]?.r ?? {};
  const responder = (p: number, o: number) => setQuiz({ ...quiz, [id]: { r: { ...resp, [p]: o } } });
  const reiniciar = () => {
    const copia = { ...quiz };
    delete copia[id];
    setQuiz(copia);
  };
  return { resp, responder, reiniciar };
}

const pregunta = "border-b border-dashed border-linea py-[.9rem] last-of-type:border-b-0";
const textoPregunta = "mb-[.55rem] font-semibold";
const opciones = "flex flex-wrap gap-2";

function Resultado({ titulo, texto, onReiniciar, boton: txtBoton }: { titulo: string; texto: string; onReiniciar: () => void; boton: string }) {
  return (
    <>
      <div data-resultado className="mt-4 rounded-2xl bg-linear-135 from-acento to-acento-claro px-[1.1rem] py-4 text-white">
        <h4 className="mb-[.3rem] text-[1.6rem] text-white">{titulo}</h4>
        <p className="m-0 text-white">{texto}</p>
      </div>
      <button type="button" className={boton({ v: "linea", chico: true }) + " mt-[.8rem]"} onClick={onReiniciar}>
        <RotateCcw aria-hidden />
        {txtBoton}
      </button>
    </>
  );
}

/** Cuestionario con respuesta correcta y explicación del libro */
export function Quiz({ b }: { b: Extract<Bloque, { t: "quiz" }> }) {
  const { resp, responder, reiniciar } = useRespuestas(b.id);
  const n = b.preguntas.length;
  const hechas = Object.keys(resp).length;
  const ok = b.preguntas.filter((p, i) => resp[i] === p[1]).length;
  const res = hechas === n ? [...b.resultados].reverse().find((x) => ok >= x[0]) : undefined;
  return (
    <Tarjeta id={"qz-" + b.id}>
      <h2 className={h2}>{b.titulo}</h2>
      {b.intro && <p className="text-suave">{b.intro}</p>}
      {b.preguntas.map((p, i) => {
        const ops = p[3] ?? b.ops ?? [];
        const r = resp[i];
        return (
          <div className={pregunta} key={i} data-pregunta>
            <p className={textoPregunta}>
              {i + 1}. {p[0]}
            </p>
            <div className={opciones}>
              {ops.map((o, j) => (
                <button
                  key={j}
                  type="button"
                  className={opcion(r == null ? undefined : j === p[1] ? "ok" : j === r ? "mal" : undefined)}
                  aria-disabled={r != null || undefined}
                  onClick={() => r == null && responder(i, j)}
                >
                  {o}
                </button>
              ))}
            </div>
            {r != null && (
              <p className="mt-[.55rem] mb-0 text-[.92rem] text-suave">
                {r === p[1] ? "✓ " : "✗ "}
                {p[2]}
              </p>
            )}
          </div>
        );
      })}
      <p className={chicoSuave + " mt-[.6rem] mb-0"}>
        {hechas} de {n} respondidas
      </p>
      {res && <Resultado titulo={`${res[1]} · ${ok}/${n}`} texto={res[2]} onReiniciar={reiniciar} boton="Volver a jugar" />}
    </Tarjeta>
  );
}

/** Test de autoconocimiento con resultado personalizado */
export function Test({ b }: { b: Extract<Bloque, { t: "test" }> }) {
  const { resp, responder, reiniciar } = useRespuestas(b.id);
  const n = b.preguntas.length;
  const hechas = Object.keys(resp).length;
  const puntos = Object.entries(resp).reduce((s, [i, j]) => s + (b.preguntas[+i]?.[1][j]?.[1] ?? 0), 0);
  const res = hechas === n ? [...b.resultados].reverse().find((x) => puntos >= x[0]) : undefined;
  return (
    <Tarjeta id={"ts-" + b.id}>
      <h2 className={h2}>{b.titulo}</h2>
      {b.intro && <p className="text-suave">{b.intro}</p>}
      {b.preguntas.map(([texto, ops], i) => (
        <div className={pregunta} key={i} data-pregunta>
          <p className={textoPregunta}>
            {i + 1}. {texto}
          </p>
          <div className={opciones}>
            {ops.map(([o], j) => (
              <button key={j} type="button" className={opcion(resp[i] === j ? "elegida" : undefined)} aria-pressed={resp[i] === j} onClick={() => responder(i, j)}>
                {o}
              </button>
            ))}
          </div>
        </div>
      ))}
      <p className={chicoSuave + " mt-[.6rem] mb-0"}>
        {hechas} de {n} respondidas
      </p>
      {res && <Resultado titulo={res[1]} texto={res[2]} onReiniciar={reiniciar} boton="Hacer el test de nuevo" />}
    </Tarjeta>
  );
}
