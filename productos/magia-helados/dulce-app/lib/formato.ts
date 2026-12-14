/* Números, dinero y fechas en formato argentino */
import { decimalesDe } from "./monedas";

/** Lee un número escrito como "1.500", "1,5", "1.500,50" o "0.5". */
export function aNum(v: unknown): number {
  if (typeof v === "number") return v;
  let s = String(v ?? "").trim().replace(/\s/g, "").replace(/[^\d.,-]/g, "");
  if (!s) return NaN;
  const c = s.lastIndexOf(",");
  const p = s.lastIndexOf(".");
  if (c > -1 && p > -1) s = c > p ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
  else if (c > -1) s = s.replace(/,/g, ".").replace(/\.(?=.*\.)/g, "");
  else if (p > -1 && s[0] !== "0" && /^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : NaN;
}

export function fmt(n: number, dec?: number): string {
  if (!Number.isFinite(n)) return "—";
  const d = dec ?? (Math.abs(n) < 10 && n % 1 !== 0 ? 2 : Math.abs(n) < 100 && n % 1 !== 0 ? 1 : 0);
  return n.toLocaleString("es-AR", { minimumFractionDigits: 0, maximumFractionDigits: d });
}

/** Monto con símbolo. Si se pasa la moneda real (ISO), respeta sus decimales: el guaraní no usa centavos. */
export function dinero(n: number, moneda = "$", divisa?: string): string {
  if (!Number.isFinite(n)) return "—";
  const m = moneda || "$";
  const a = Math.abs(n);
  const maxDec = divisa ? Math.min(2, decimalesDe(divisa)) : 2;
  const dec = maxDec > 0 && a < 100 && Math.round(a * 100) % 100 !== 0 ? maxDec : 0;
  const t = a.toLocaleString("es-AR", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  return (n < 0 ? "−" : "") + (m.length === 1 ? m + t : m + " " + t);
}

/** Precio redondo según su tamaño (al 100, al 10, al 0,5…). */
export function redondear(p: number): number {
  if (!Number.isFinite(p) || p <= 0) return p;
  const paso = p >= 1000 ? 100 : p >= 100 ? 10 : p >= 10 ? 0.5 : 0.1;
  return Math.round(p / paso) * paso;
}

/** 0,5 → "½", 1,75 → "1 ¾" */
export function fraccion(q: number): string {
  const ent = Math.floor(q + 1e-9);
  const r = q - ent;
  if (r >= 0.85) return String(ent + 1);
  const f = r > 0.2 && r < 0.3 ? "¼" : r >= 0.3 && r < 0.4 ? "⅓" : r >= 0.4 && r < 0.6 ? "½" : r >= 0.6 && r < 0.7 ? "⅔" : r >= 0.7 ? "¾" : "";
  return (ent ? ent + (f ? " " : "") : "") + f || "0";
}

/** ["a","b","c"] → "a, b y c" */
export function lista(arr: string[]): string {
  return arr.length <= 1 ? arr[0] ?? "" : arr.slice(0, -1).join(", ") + " y " + arr[arr.length - 1];
}

export function hoyISO(d = new Date()): string {
  const z = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}

export function fechaLinda(iso: string): string {
  if (!iso) return "Sin fecha";
  return new Date(iso + "T12:00:00").toLocaleDateString("es-AR", { weekday: "short", day: "numeric", month: "short" });
}

export function fmtTiempo(ms: number): string {
  const s = Math.round(Math.max(0, ms) / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const z = (n: number) => String(n).padStart(2, "0");
  return (h ? h + ":" + z(m) : z(m)) + ":" + z(s % 60);
}

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export const normal = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
