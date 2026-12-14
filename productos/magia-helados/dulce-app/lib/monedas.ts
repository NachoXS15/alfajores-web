/* Monedas reales (código ISO 4217) con las que se puede trabajar en la app */

export interface Moneda {
  codigo: string;
  nombre: string;
  simbolo: string;
}

export const MONEDAS: Moneda[] = [
  { codigo: "ARS", nombre: "Peso argentino", simbolo: "$" },
  { codigo: "BOB", nombre: "Boliviano", simbolo: "Bs" },
  { codigo: "BRL", nombre: "Real brasileño", simbolo: "R$" },
  { codigo: "CLP", nombre: "Peso chileno", simbolo: "$" },
  { codigo: "COP", nombre: "Peso colombiano", simbolo: "$" },
  { codigo: "CRC", nombre: "Colón costarricense", simbolo: "₡" },
  { codigo: "DOP", nombre: "Peso dominicano", simbolo: "RD$" },
  { codigo: "EUR", nombre: "Euro", simbolo: "€" },
  { codigo: "GTQ", nombre: "Quetzal guatemalteco", simbolo: "Q" },
  { codigo: "HNL", nombre: "Lempira hondureño", simbolo: "L" },
  { codigo: "MXN", nombre: "Peso mexicano", simbolo: "$" },
  { codigo: "NIO", nombre: "Córdoba nicaragüense", simbolo: "C$" },
  { codigo: "PAB", nombre: "Balboa panameño", simbolo: "B/." },
  { codigo: "PEN", nombre: "Sol peruano", simbolo: "S/" },
  { codigo: "PYG", nombre: "Guaraní paraguayo", simbolo: "₲" },
  { codigo: "USD", nombre: "Dólar estadounidense", simbolo: "US$" },
  { codigo: "UYU", nombre: "Peso uruguayo", simbolo: "$" },
  { codigo: "VES", nombre: "Bolívar venezolano", simbolo: "Bs." },
];

export const DIVISA_INICIAL = "ARS";

export function buscarMoneda(codigo: string): Moneda | undefined {
  return MONEDAS.find((m) => m.codigo === codigo);
}

/**
 * Quien usó la app antes de elegir moneda solo tiene el símbolo guardado:
 * si ese símbolo es de una sola moneda, se deduce; si no, queda la inicial.
 */
export function deducirDivisa(simbolo: string): string {
  const s = simbolo.trim().toLowerCase();
  const extra: Record<string, string> = { "u$s": "USD", usd: "USD", gs: "PYG", "s/.": "PEN" };
  if (extra[s]) return extra[s];
  const posibles = MONEDAS.filter((m) => m.simbolo.toLowerCase() === s || m.codigo.toLowerCase() === s);
  return posibles.length === 1 ? posibles[0].codigo : DIVISA_INICIAL;
}

const cacheDecimales = new Map<string, number>();

/** Cuántos decimales usa la moneda (el guaraní y el peso chileno no usan centavos). */
export function decimalesDe(codigo: string): number {
  let d = cacheDecimales.get(codigo);
  if (d === undefined) {
    try {
      d = new Intl.NumberFormat("es-AR", { style: "currency", currency: codigo }).resolvedOptions().maximumFractionDigits ?? 2;
    } catch {
      d = 2;
    }
    cacheDecimales.set(codigo, d);
  }
  return d;
}
