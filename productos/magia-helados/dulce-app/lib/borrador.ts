/*
 * Borrador de pedido entre pantallas (no se guarda).
 * Lo usan "Nuevo pedido" del inicio y "Pedido" de una clienta para abrir el formulario ya completo.
 */
import type { Pedido } from "./tipos";

let borrador: Partial<Pedido> | null = null;

export function dejarBorrador(p: Partial<Pedido>): void {
  borrador = p;
}

export function tomarBorrador(): Partial<Pedido> | null {
  const b = borrador;
  borrador = null;
  return b;
}
