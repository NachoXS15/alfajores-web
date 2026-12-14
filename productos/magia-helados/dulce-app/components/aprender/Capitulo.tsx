"use client";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@dulce/lib/enlaces";
import { useStore } from "@dulce/lib/store";
import type { Capitulo as TCapitulo } from "@dulce/lib/tipos";
import { useCapitulos } from "../datos/Contextos";
import { Cabeza, Tarjeta } from "../ui/Basicos";
import { boton, filaBotones } from "../ui/estilos";
import { useToast } from "../shell/Toast";
import { Bloque } from "./Bloque";

/** Un capítulo completo con sus bloques interactivos */
export function Capitulo({ cap }: { cap: TCapitulo }) {
  const capitulos = useCapitulos();
  const sig = capitulos[capitulos.findIndex((c) => c.id === cap.id) + 1];
  const [caps, setCaps] = useStore("caps");
  const toast = useToast();
  const hecho = caps.includes(cap.id);

  const alternar = () => {
    if (hecho) setCaps(caps.filter((x) => x !== cap.id));
    else {
      setCaps([...caps, cap.id]);
      toast("¡Capítulo completado! Seguís sumando.");
    }
  };

  return (
    <>
      <Link href="/aprender" className={boton({ v: "linea", chico: true }) + " mb-4"}>
        <ChevronLeft aria-hidden />
        Capítulos
      </Link>
      <Cabeza ceja={cap.kicker} titulo={cap.titulo} bajada={cap.bajada} />
      {cap.bloques.map((b, j) => (
        <Bloque key={j} b={b} clave={`${cap.id}-${j}`} capId={cap.id} />
      ))}
      <Tarjeta suave className="text-center">
        <p className="font-semibold">{hecho ? "¡Capítulo completado!" : "¿Terminaste este capítulo?"}</p>
        <div className={filaBotones + " justify-center"}>
          <button type="button" className={boton({ v: hecho ? "sec" : "primario" })} onClick={alternar}>
            <Check aria-hidden />
            {hecho ? "Completado" : "Marcar como completado"}
          </button>
          {sig ? (
            <Link href={"/aprender/" + sig.id} className={boton({ v: "linea" })}>
              Siguiente: {sig.corto}
              <ChevronRight aria-hidden />
            </Link>
          ) : (
            <Link href="/" className={boton({ v: "linea" })}>
              Volver al inicio
            </Link>
          )}
        </div>
      </Tarjeta>
    </>
  );
}
