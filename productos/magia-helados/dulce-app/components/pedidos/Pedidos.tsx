"use client";
import { Check, ClipboardList, Download, MessageCircle, Pencil, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useDinero, useDivisa } from "@dulce/hooks/useDinero";
import { tomarBorrador } from "@dulce/lib/borrador";
import { comprasDe, mismoNombre, totalPedido } from "@dulce/lib/calculos";
import { cx } from "@dulce/lib/cx";
import { aNum, fechaLinda, hoyISO, uid } from "@dulce/lib/formato";
import { descargar, linkWhatsApp } from "@dulce/lib/navegador";
import { useStore } from "@dulce/lib/store";
import type { Pedido } from "@dulce/lib/tipos";
import { Vacio } from "../ui/Basicos";
import { boton, chicoSuave, chip, filaChips, toggle } from "../ui/estilos";
import { useToast } from "../shell/Toast";
import { FormPedido, pedidoVacio, type BorradorPedido } from "./FormPedido";

type Filtro = "pend" | "entregados" | "todos";
const FILTROS: [Filtro, string][] = [["pend", "Pendientes"], ["entregados", "Entregados"], ["todos", "Todos"]];
const pasa = (p: Pedido, f: Filtro) => (f === "todos" ? true : f === "pend" ? !p.entregado : p.entregado);

/** Lista de pedidos con estados, aviso por WhatsApp y planilla */
export function Pedidos() {
  const [pedidos, setPedidos] = useStore("pedidos");
  const [clientas, setClientas] = useStore("clientes");
  const plata = useDinero();
  const divisa = useDivisa().codigo;
  const toast = useToast();
  const [form, setForm] = useState<BorradorPedido | null>(null);
  const [filtro, setFiltro] = useState<Filtro>("pend");
  const [confirmar, setConfirmar] = useState<string | null>(null);

  // Si llegaste desde "Nuevo pedido" (inicio o una clienta), el formulario se abre completo
  useEffect(() => {
    const b = tomarBorrador();
    if (b) setForm({ ...pedidoVacio(hoyISO()), ...b });
  }, []);

  const ordenados = [...pedidos].sort((a, b) => ((a.fecha || "9") < (b.fecha || "9") ? -1 : 1));
  const lista = ordenados.filter((p) => pasa(p, filtro));

  const guardar = () => {
    if (!form) return;
    if (!(aNum(form.cant) > 0)) {
      toast("Poné una cantidad.");
      return;
    }
    if (form.id) setPedidos(pedidos.map((p) => (p.id === form.id ? ({ ...p, ...form } as Pedido) : p)));
    else setPedidos([...pedidos, { ...form, id: uid(), entregado: false, creado: Date.now() }]);
    const nombre = form.cliente.trim();
    if (nombre && !clientas.some((c) => mismoNombre(c.nombre, nombre))) {
      setClientas([...clientas, { id: uid(), nombre, tel: "", zona: "", fav: form.producto || "", notas: "", canjeados: 0 }]);
    }
    setForm(null);
    setFiltro("pend");
    toast("¡Pedido guardado!");
  };

  const alternar = (p: Pedido, k: "entregado" | "pagado") => {
    const nuevos = pedidos.map((x) => (x.id === p.id ? { ...x, [k]: !x[k] } : x));
    setPedidos(nuevos);
    if (k === "entregado" && !p.entregado) {
      const n = comprasDe(nuevos, p.cliente);
      if (n && n % 5 === 0) toast(`¡${p.cliente} completó su tarjeta! Tiene un vasito de regalo.`);
    }
  };

  const borrar = (p: Pedido) => {
    if (confirmar !== p.id) {
      setConfirmar(p.id);
      return;
    }
    setConfirmar(null);
    setPedidos(pedidos.filter((x) => x.id !== p.id));
    toast("Pedido borrado.");
  };

  const planilla = () => {
    const filas = [["Fecha", "Clienta", "Producto", "Cantidad", `Precio (${divisa})`, `Total (${divisa})`, `Costo unitario (${divisa})`, "Entregado", "Pagado", "Notas"]].concat(
      pedidos.map((p) => [p.fecha, p.cliente, p.producto, p.cant, p.precio, String(totalPedido(p)), p.costo, p.entregado ? "Sí" : "No", p.pagado ? "Sí" : "No", p.notas]),
    );
    const csv = "﻿" + filas.map((f) => f.map((x) => '"' + String(x ?? "").replace(/"/g, '""') + '"').join(";")).join("\n");
    descargar("pedidos-dulce-app.csv", csv, "text/csv;charset=utf-8");
  };

  return (
    <>
      {form ? (
        <FormPedido valor={form} onCambio={setForm} onGuardar={guardar} onCancelar={() => setForm(null)} />
      ) : (
        <button type="button" className={boton() + " mb-4"} onClick={() => setForm(pedidoVacio(hoyISO()))}>
          <Plus aria-hidden />
          Nuevo pedido
        </button>
      )}

      <div className={filaChips}>
        {FILTROS.map(([v, t]) => (
          <button key={v} type="button" className={chip(filtro === v)} aria-pressed={filtro === v} onClick={() => setFiltro(v)}>
            {t} ({pedidos.filter((p) => pasa(p, v)).length})
          </button>
        ))}
      </div>

      {lista.length ? (
        lista.map((p) => {
          const total = totalPedido(p);
          const cli = clientas.find((c) => mismoNombre(c.nombre, p.cliente));
          const msj = `¡Hola ${p.cliente || ""}! Tu pedido de ${p.cant} ${p.producto} ya está listo. Total: ${plata(total)}. ¡Gracias por elegir mis helados!`;
          return (
            <article
              key={p.id}
              data-pedido
              className={cx("mb-[.7rem] flex flex-col gap-[.55rem] rounded-tarjeta border border-linea bg-superficie px-4 py-[.9rem] shadow-[var(--sombra)]", p.entregado && "opacity-85")}
            >
              <div className="flex items-start justify-between gap-[.8rem]">
                <div>
                  <b className="text-[1.05rem]">{p.cliente || "Sin nombre"}</b>
                  <div className={chicoSuave}>
                    {fechaLinda(p.fecha)}
                    {p.notas ? " · " + p.notas : ""}
                  </div>
                </div>
                <span className="font-titulo text-[1.5rem] font-bold whitespace-nowrap">{plata(total)}</span>
              </div>
              <div>
                {p.cant} × {p.producto || "Producto"} <span className={chicoSuave}>({plata(aNum(p.precio))} c/u)</span>
              </div>
              <div className="flex flex-wrap gap-[.45rem]">
                <button type="button" className={toggle(p.entregado)} onClick={() => alternar(p, "entregado")}>
                  <Check aria-hidden />
                  {p.entregado ? "Entregado" : "Marcar entregado"}
                </button>
                <button type="button" className={toggle(p.pagado)} onClick={() => alternar(p, "pagado")}>
                  {p.pagado ? "Pagado" : "Sin pagar"}
                </button>
                <a className={toggle()} href={linkWhatsApp(cli?.tel, msj)} target="_blank" rel="noopener">
                  <MessageCircle aria-hidden />
                  Avisar
                </a>
                <button
                  type="button"
                  className={toggle()}
                  onClick={() => {
                    setForm({ ...p });
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  <Pencil aria-hidden />
                  Editar
                </button>
                <button type="button" className={toggle() + " text-alerta!"} onClick={() => borrar(p)}>
                  {confirmar === p.id ? "¿Seguro? Tocá de nuevo" : "Borrar"}
                </button>
              </div>
            </article>
          );
        })
      ) : (
        <Vacio icono={ClipboardList}>{filtro === "pend" ? "No tenés pedidos pendientes." : "Todavía no hay pedidos acá."}</Vacio>
      )}

      {pedidos.length > 0 && (
        <button type="button" className={boton({ v: "linea", chico: true })} onClick={planilla}>
          <Download aria-hidden />
          Descargar planilla (CSV)
        </button>
      )}
    </>
  );
}
