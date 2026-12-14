"use client";
import { Copy, MessageCircle } from "lucide-react";
import { textoMensaje } from "@dulce/lib/calculos";
import { copiarTexto, linkWhatsApp } from "@dulce/lib/navegador";
import { useStore } from "@dulce/lib/store";
import type { Bloque, EstadoMensaje } from "@dulce/lib/tipos";
import { useRecetas } from "../../datos/Contextos";
import { Tarjeta } from "../../ui/Basicos";
import { Campo, Entrada, Selector } from "../../ui/Campos";
import { boton, cajaPaso, chicoSuave, chip, fila2, filaBotones, h2 } from "../../ui/estilos";
import { OpcionesRecetas } from "../../ui/SelectorReceta";
import { useToast } from "../../shell/Toast";

/** Arma el mensaje de la semana (ejemplo del libro) para Instagram o WhatsApp */
export function Generador({ b }: { b: Extract<Bloque, { t: "generador" }> }) {
  const [g, setG] = useStore("msj");
  const recetas = useRecetas();
  const toast = useToast();
  const cambiar = (x: Partial<EstadoMensaje>) => setG({ ...g, ...x });
  const texto = textoMensaje(g);

  const sumar = (n: number) => {
    const r = recetas.find((x) => x.n === n);
    if (r && !g.sabores.includes(r.t)) cambiar({ sabores: [...g.sabores, r.t] });
  };

  return (
    <Tarjeta id="gen">
      <h2 className={h2}>{b.titulo}</h2>
      <p className="text-suave">Armá tu mensaje para Instagram, estados o tu lista de difusión de WhatsApp.</p>
      <Campo etiqueta="Sumá los sabores de la semana" htmlFor="g-sab">
        <Selector id="g-sab" value="" onChange={(e) => e.target.value && sumar(+e.target.value)}>
          <option value="">Elegí un sabor…</option>
          <OpcionesRecetas />
        </Selector>
      </Campo>
      <div className="-mt-[.3rem] mb-[.9rem] flex flex-wrap gap-[.3rem]">
        {g.sabores.length ? (
          g.sabores.map((s, i) => (
            <button key={s} type="button" className={chip(true)} aria-label={`Quitar ${s}`} onClick={() => cambiar({ sabores: g.sabores.filter((_, j) => j !== i) })}>
              {s} ✕
            </button>
          ))
        ) : (
          <span className={chicoSuave}>Todavía no elegiste sabores.</span>
        )}
      </div>
      <div className={fila2}>
        <Campo etiqueta="Día de entrega" htmlFor="g-dia">
          <Entrada id="g-dia" value={g.dia} onChange={(e) => cambiar({ dia: e.target.value })} />
        </Campo>
        <Campo etiqueta="Pedidos hasta" htmlFor="g-cierre">
          <Entrada id="g-cierre" value={g.cierre} onChange={(e) => cambiar({ cierre: e.target.value })} />
        </Campo>
      </div>
      <Campo etiqueta="Tamaños" htmlFor="g-tam">
        <Entrada id="g-tam" value={g.tam} onChange={(e) => cambiar({ tam: e.target.value })} />
      </Campo>
      <div className={cajaPaso + " whitespace-pre-wrap"} id="g-txt">
        {texto}
      </div>
      <div className={filaBotones}>
        <button type="button" className={boton()} onClick={async () => toast((await copiarTexto(texto)) ? "¡Copiado! Ya lo podés pegar." : "No se pudo copiar automáticamente.")}>
          <Copy aria-hidden />
          Copiar
        </button>
        <a className={boton({ v: "sec" })} href={linkWhatsApp("", texto)} target="_blank" rel="noopener">
          <MessageCircle aria-hidden />
          Compartir por WhatsApp
        </a>
      </div>
    </Tarjeta>
  );
}
