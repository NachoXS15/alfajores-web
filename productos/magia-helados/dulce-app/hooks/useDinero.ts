"use client";
import { useCallback } from "react";
import { dinero } from "@dulce/lib/formato";
import { buscarMoneda, deducirDivisa, type Moneda } from "@dulce/lib/monedas";
import { useStore } from "@dulce/lib/store";

/** Formatea montos con el símbolo y la moneda que eligió la persona en Ajustes. */
export function useDinero() {
  const [moneda] = useStore("moneda");
  const divisa = useDivisa().codigo;
  return useCallback((n: number) => dinero(n, moneda, divisa), [moneda, divisa]);
}

export function useMoneda(): string {
  const [moneda] = useStore("moneda");
  return moneda || "$";
}

/** La moneda real en la que trabaja (si nunca la eligió, se deduce del símbolo). */
export function useDivisa(): Moneda {
  const [divisa] = useStore("divisa");
  const [moneda] = useStore("moneda");
  const codigo = divisa || deducirDivisa(moneda || "$");
  return buscarMoneda(codigo) ?? { codigo, nombre: codigo, simbolo: moneda || "$" };
}
