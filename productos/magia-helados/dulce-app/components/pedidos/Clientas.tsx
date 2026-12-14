"use client";
import { Check, Gift, MessageCircle, Plus, Users } from "lucide-react";
import { useRouter } from "@dulce/lib/enlaces";
import { useState } from "react";
import { dejarBorrador } from "@dulce/lib/borrador";
import { comprasDe, mismoNombre } from "@dulce/lib/calculos";
import { cx } from "@dulce/lib/cx";
import { hoyISO, uid } from "@dulce/lib/formato";
import { linkWhatsApp } from "@dulce/lib/navegador";
import { useStore } from "@dulce/lib/store";
import type { Clienta } from "@dulce/lib/tipos";
import { Aviso, Tarjeta, Vacio } from "../ui/Basicos";
import { Campo, Entrada } from "../ui/Campos";
import { boton, cont, etq, fila2, filaBotones, grilla2, h2, toggle } from "../ui/estilos";
import { useToast } from "../shell/Toast";

type Borrador = Omit<Clienta, "id" | "canjeados"> & { id?: string; canjeados?: number };
const vacia: Borrador = { nombre: "", tel: "", zona: "", fav: "", notas: "" };

/** Clientas con tarjeta de fidelidad del libro: 5 compras, un vasito de regalo */
export function Clientas() {
  const [clientas, setClientas] = useStore("clientes");
  const [pedidos, setPedidos] = useStore("pedidos");
  const [form, setForm] = useState<Borrador | null>(null);
  const [confirmar, setConfirmar] = useState<string | null>(null);
  const toast = useToast();
  const router = useRouter();
  const ordenadas = [...clientas].sort((a, b) => a.nombre.localeCompare(b.nombre));

  const guardar = () => {
    if (!form || !form.nombre.trim()) {
      toast("Poné al menos el nombre.");
      return;
    }
    if (form.id) {
      const vieja = clientas.find((c) => c.id === form.id);
      setClientas(clientas.map((c) => (c.id === form.id ? ({ ...c, ...form } as Clienta) : c)));
      if (vieja && vieja.nombre !== form.nombre) {
        setPedidos(pedidos.map((p) => (mismoNombre(p.cliente, vieja.nombre) ? { ...p, cliente: form.nombre } : p)));
      }
    } else {
      setClientas([...clientas, { ...form, id: uid(), canjeados: 0 }]);
    }
    setForm(null);
    toast("Clienta guardada.");
  };

  const borrar = (c: Clienta) => {
    if (confirmar !== c.id) {
      setConfirmar(c.id);
      return;
    }
    setConfirmar(null);
    setClientas(clientas.filter((x) => x.id !== c.id));
  };

  const nuevoPedido = (c: Clienta) => {
    dejarBorrador({ cliente: c.nombre, producto: c.fav || "", fecha: hoyISO() });
    router.push("/pedidos");
  };

  const canjear = (c: Clienta) => {
    setClientas(clientas.map((x) => (x.id === c.id ? { ...x, canjeados: (x.canjeados || 0) + 1 } : x)));
    toast("¡Regalo canjeado!");
  };

  const campo = (k: keyof Borrador, etiqueta: string, extra?: { placeholder?: string; inputMode?: "tel" }) =>
    form && (
      <Campo etiqueta={etiqueta} htmlFor={"fc-" + k}>
        <Entrada id={"fc-" + k} value={String(form[k] ?? "")} placeholder={extra?.placeholder} inputMode={extra?.inputMode} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
      </Campo>
    );

  return (
    <>
      {form ? (
        <div className="mb-4 rounded-tarjeta border-[1.5px] border-acento-txt bg-superficie p-[1.1rem]">
          <h2 className={h2}>{form.id ? "Editar clienta" : "Nueva clienta"}</h2>
          <div className={fila2}>
            {campo("nombre", "Nombre")}
            {campo("tel", "WhatsApp (con código de país)", { placeholder: "Ej: 5491112345678", inputMode: "tel" })}
            {campo("zona", "Zona o dirección")}
            {campo("fav", "Sabor favorito")}
          </div>
          {campo("notas", "Alergias y notas", { placeholder: "Ej: sin maní, prefiere entrega a la tarde" })}
          <div className={filaBotones}>
            <button type="button" className={boton()} onClick={guardar}>
              <Check aria-hidden />
              Guardar
            </button>
            <button type="button" className={boton({ v: "sec" })} onClick={() => setForm(null)}>
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className={boton() + " mb-4"} onClick={() => setForm({ ...vacia })}>
          <Plus aria-hidden />
          Nueva clienta
        </button>
      )}

      <Aviso icono={Gift}>Tarjeta de fidelidad del libro: con cinco compras, un vasito de regalo. Cada pedido entregado suma un sello.</Aviso>

      {ordenadas.length ? (
        <div className={grilla2}>
          {ordenadas.map((c) => {
            const n = comprasDe(pedidos, c.nombre);
            const regalos = Math.floor(n / 5) - (c.canjeados || 0);
            const sellos = n % 5;
            return (
              <Tarjeta key={c.id} className="mb-0!">
                <div className={cont}>
                  <h3 className="m-0 text-[1.45rem] font-bold">{c.nombre}</h3>
                  <span className={etq()}>
                    {n} compra{n === 1 ? "" : "s"}
                  </span>
                </div>
                {c.fav && (
                  <p className="my-[.2rem] text-[.88rem]">
                    Sabor favorito: <b>{c.fav}</b>
                  </p>
                )}
                {c.notas && <p className="my-[.2rem] text-[.88rem] text-alerta">{c.notas}</p>}
                {c.zona && <p className="my-[.2rem] text-[.88rem] text-suave">{c.zona}</p>}
                <div className="my-[.4rem] flex gap-[.35rem]" aria-label={`${sellos} de 5 sellos`}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <i key={i} className={cx("size-[22px] rounded-full border-2", i < sellos ? "border-acento bg-acento" : "border-dashed border-principal-2")} />
                  ))}
                </div>
                {regalos > 0 && (
                  <Aviso tipo="ok" icono={Gift}>
                    ¡Tiene {regalos} regalo{regalos > 1 ? "s" : ""} disponible{regalos > 1 ? "s" : ""}!
                  </Aviso>
                )}
                <div className="flex flex-wrap gap-[.45rem]">
                  {c.tel && (
                    <a className={toggle()} href={linkWhatsApp(c.tel, `¡Hola ${c.nombre}!`)} target="_blank" rel="noopener">
                      <MessageCircle aria-hidden />
                      WhatsApp
                    </a>
                  )}
                  <button type="button" className={toggle()} onClick={() => nuevoPedido(c)}>
                    <Plus aria-hidden />
                    Pedido
                  </button>
                  {regalos > 0 && (
                    <button type="button" className={toggle(true)} onClick={() => canjear(c)}>
                      Canjear regalo
                    </button>
                  )}
                  <button
                    type="button"
                    className={toggle()}
                    onClick={() => {
                      setForm({ ...c });
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    Editar
                  </button>
                  <button type="button" className={toggle() + " text-alerta!"} onClick={() => borrar(c)}>
                    {confirmar === c.id ? "¿Seguro? Tocá de nuevo" : "Borrar"}
                  </button>
                </div>
              </Tarjeta>
            );
          })}
        </div>
      ) : (
        <Vacio icono={Users}>Todavía no cargaste clientas.</Vacio>
      )}
    </>
  );
}
