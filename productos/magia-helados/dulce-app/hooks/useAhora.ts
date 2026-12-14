"use client";
import { useEffect, useState } from "react";

/** Devuelve la hora actual y se actualiza cada segundo (para temporizadores). */
export function useAhora(activo = true): number {
  const [ahora, setAhora] = useState(() => Date.now());
  useEffect(() => {
    if (!activo) return;
    setAhora(Date.now());
    const id = window.setInterval(() => setAhora(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [activo]);
  return ahora;
}
