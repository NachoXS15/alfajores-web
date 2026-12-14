/* Cálculos de la app: costos, precios, equilibrio, porciones, promociones, pedidos y progreso */
import { TOTAL_RECETAS, UNIDADES_ENV } from "@dulce/data/constantes";
import { aNum, fmt, fraccion, lista, redondear } from "./formato";
import type {
  EstadoCosto, EstadoEquilibrio, EstadoMensaje, EstadoPorciones, FilaIngrediente,
  Pedido, PrecioGuardado, RecetaCosteo, UnidadEnvase,
} from "./tipos";

/* ---------- Costo de una receta ---------- */
export const clavePrecio = (n: string) => String(n || "").toLowerCase().replace(/\(opcional\)/, "").trim();

export function filasDeReceta(r: Pick<RecetaCosteo, "c"> | undefined, precios: Record<string, PrecioGuardado>): FilaIngrediente[] {
  if (!r) return [filaVacia()];
  return r.c.map(([nombre, q, u, opc]) => {
    const g = precios[clavePrecio(nombre)];
    return {
      nombre: nombre + (opc ? " (opcional)" : ""),
      usa: String(q).replace(".", ","),
      u,
      env: g ? g.env : "",
      envU: g && UNIDADES_ENV[u].includes(g.envU) ? g.envU : UNIDADES_ENV[u][0],
      precio: g ? g.precio : "",
    };
  });
}

export const filaVacia = (): FilaIngrediente => ({ nombre: "", usa: "", u: "g", env: "", envU: "g", precio: "" });

/** Calculadora lista para una receta (sin receta: en blanco) */
export function costoInicial(r: Pick<RecetaCosteo, "n" | "L" | "c"> | undefined, precios: Record<string, PrecioGuardado>): EstadoCosto {
  return {
    receta: r ? r.n : 0, ejemplo: false, ind: "15", litros: r ? String(r.L).replace(".", ",") : "1", merma: "3", uni: "125", uniOtro: "",
    pack: "", mult: 2.8, redondear: true, precioManual: "", horas: "3",
    filas: filasDeReceta(r, precios),
  };
}

const base = (q: string, uni: UnidadEnvase) => {
  const n = aNum(q);
  if (!Number.isFinite(n)) return NaN;
  return uni === "kg" || uni === "l" ? n * 1000 : n;
};
const esUnidad = (uni: UnidadEnvase) => uni === "u";

/** La cuenta del libro: precio del envase ÷ cantidad del envase × cantidad que usás */
export function costoFila(f: FilaIngrediente): number {
  const usa = base(f.usa, f.u);
  const env = base(f.env, f.envU);
  const pr = aNum(f.precio);
  if (!Number.isFinite(usa) || !Number.isFinite(env) || !Number.isFinite(pr) || env <= 0) return NaN;
  if (esUnidad(f.u) !== esUnidad(f.envU)) return NaN;
  return (pr / env) * usa;
}

export interface ResultadoCosto {
  ing: number; ind: number; indP: number; tanda: number; litros: number; merma: number; uniMl: number;
  unidades: number; pack: number; costoUni: number; sugerido: number; precio: number; manual: boolean;
  gan: number; ganTanda: number; margen: number; porHora: number; faltan: number; mezcla: number;
}

export function calcularCosto(c: EstadoCosto): ResultadoCosto {
  let ing = 0;
  let faltan = 0;
  let mezcla = 0;
  c.filas.forEach((f) => {
    const v = costoFila(f);
    if (Number.isFinite(v)) ing += v;
    else if (f.nombre.trim() && f.usa.trim()) {
      faltan++;
      if (aNum(f.env) > 0 && esUnidad(f.u) !== esUnidad(f.envU)) mezcla++;
    }
  });
  const indP = aNum(c.ind) || 0;
  const ind = (ing * indP) / 100;
  const tanda = ing + ind;
  const litros = aNum(c.litros) || 0;
  const merma = Math.min(Math.max(aNum(c.merma) || 0, 0), 90);
  const uniMl = c.uni === "otro" ? aNum(c.uniOtro) : aNum(c.uni);
  const unidades = uniMl > 0 ? Math.floor((litros * (1 - merma / 100) * 1000) / uniMl + 1e-9) : 0;
  const pack = aNum(c.pack) || 0;
  const costoUni = unidades > 0 ? tanda / unidades + pack : NaN;
  const sugerido = costoUni * (c.mult || 2.8);
  const manualN = aNum(c.precioManual);
  const manual = Number.isFinite(manualN) && manualN > 0;
  const precio = manual ? manualN : c.redondear ? redondear(sugerido) : sugerido;
  const gan = precio - costoUni;
  const horas = aNum(c.horas);
  return {
    ing, ind, indP, tanda, litros, merma, uniMl, unidades, pack, costoUni, sugerido, precio, manual, gan,
    ganTanda: gan * unidades, margen: precio > 0 ? (gan / precio) * 100 : NaN,
    porHora: horas > 0 ? (gan * unidades) / horas : NaN, faltan, mezcla,
  };
}

/* ---------- ¿Cuántos necesito vender? ---------- */
export function equilibrio(e: EstadoEquilibrio) {
  const fijos = aNum(e.fijos), gan = aNum(e.gan), pt = aNum(e.porTanda), meta = aNum(e.meta);
  if (!(fijos >= 0) || !(gan > 0)) return null;
  const tandas = (n: number) => (pt > 0 ? Math.ceil(n / pt - 1e-9) : null);
  const cubrir = Math.ceil(fijos / gan - 1e-9);
  const conMeta = meta > 0 ? Math.ceil((fijos + meta) / gan - 1e-9) : null;
  return { cubrir, conMeta, tandasCubrir: tandas(cubrir), tandasMeta: conMeta ? tandas(conMeta) : null };
}

/* ---------- Porciones y tandas ---------- */
export function objetivoLitros(p: EstadoPorciones): number {
  const cant = aNum(p.cant);
  if (p.modo === "porciones") return cant * 0.125;
  if (p.modo === "litros") return cant;
  return (cant * aNum(p.envMl)) / 1000;
}

export function cantLinda(q: number, u: string): string {
  if (u === "u") return fraccion(Math.round(q * 2) / 2);
  if (q >= 1000 && u === "ml") return fmt(q / 1000, 2) + " l";
  if (q >= 1000 && u === "g") return fmt(q / 1000, 2) + " kg";
  return (q < 20 ? fmt(Math.round(q * 10) / 10, 1) : fmt(Math.round(q))) + " " + u;
}

/* ---------- Pedidos ---------- */
export type Periodo = "semana" | "mes" | "todo";

export function pedidosPeriodo(peds: Pedido[], per: Periodo): Pedido[] {
  if (per === "todo") return peds;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  let desde: Date;
  let hasta: Date;
  if (per === "semana") {
    desde = new Date(hoy);
    desde.setDate(desde.getDate() - ((desde.getDay() + 6) % 7));
    hasta = new Date(desde);
    hasta.setDate(desde.getDate() + 7);
  } else {
    desde = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    hasta = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 1);
  }
  return peds.filter((p) => {
    if (!p.fecha) return false;
    const f = new Date(p.fecha + "T12:00:00");
    return f >= desde && f < hasta;
  });
}

export const totalPedido = (p: Pedido) => (aNum(p.cant) || 0) * (aNum(p.precio) || 0);

export function totales(peds: Pedido[]) {
  let vendido = 0, cobrado = 0, costo = 0, conCosto = 0, sinCosto = 0;
  peds.forEach((p) => {
    const t = totalPedido(p);
    vendido += t;
    if (p.pagado) cobrado += t;
    const c = aNum(p.costo);
    if (Number.isFinite(c) && c > 0) {
      costo += c * (aNum(p.cant) || 0);
      conCosto += t;
    } else if (t) sinCosto++;
  });
  return { vendido, cobrado, porCobrar: vendido - cobrado, costo, ganancia: conCosto - costo, sinCosto };
}

const mismoNombre = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

export function comprasDe(peds: Pedido[], nombre: string): number {
  return peds.filter((p) => p.entregado && mismoNombre(p.cliente, nombre)).length;
}
export { mismoNombre };

/* ---------- Progreso general ---------- */
export function progreso(caps: string[], hechas: number[], idsCapitulos: string[]) {
  const c = caps.filter((id) => idsCapitulos.includes(id)).length;
  const h = hechas.length;
  const total = idsCapitulos.length || 1;
  const pct = Math.round(((c / total) * 0.6 + (h / TOTAL_RECETAS) * 0.4) * 100);
  return { pct, caps: c, hechas: h, totalCaps: idsCapitulos.length };
}

/* ---------- Mensaje de la semana ---------- */
export function textoMensaje(g: EstadoMensaje): string {
  const sab = g.sabores.length ? lista(g.sabores) : "Tramontana, Frutilla a la crema y Limón";
  const tam = g.tam ? g.tam.replace(/\.$/, "") + ". " : "";
  return `¡Llegó el ${g.dia || "viernes"} de helado! Esta semana: ${sab}. ${tam}Pedidos por WhatsApp hasta ${g.cierre || "el jueves a las 20 h"}.`;
}
