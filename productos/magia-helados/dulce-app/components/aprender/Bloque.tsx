"use client";
import type { Bloque as TBloque } from "@dulce/lib/tipos";
import { Alergenos } from "./bloques/Alergenos";
import { Carrusel } from "./bloques/Carrusel";
import { Checklist } from "./bloques/Checklist";
import { Generador } from "./bloques/Generador";
import { Logros } from "./bloques/Logros";
import { Pasos } from "./bloques/Pasos";
import { Quiz, Test } from "./bloques/Quiz";
import { Reflexion } from "./bloques/Reflexion";
import { Selector } from "./bloques/Selector";
import { BotonBloque, Cita, Copiar, Dato, Tabla, Texto } from "./bloques/Simples";
import { Tarjetas } from "./bloques/Tarjetas";

/** Elige el componente según el tipo de bloque del capítulo */
export function Bloque({ b, clave, capId }: { b: TBloque; clave: string; capId: string }) {
  switch (b.t) {
    case "cita": return <Cita b={b} />;
    case "texto": return <Texto b={b} />;
    case "dato": return <Dato b={b} />;
    case "boton": return <BotonBloque b={b} />;
    case "tarjetas": return <Tarjetas b={b} clave={clave} />;
    case "tabla": return <Tabla b={b} />;
    case "checklist": return <Checklist b={b} />;
    case "reflexion": return <Reflexion b={b} />;
    case "carrusel": return <Carrusel b={b} />;
    case "quiz": return <Quiz b={b} />;
    case "test": return <Test b={b} />;
    case "pasos": return <Pasos b={b} capId={capId} />;
    case "selector": return <Selector b={b} />;
    case "alergenos": return <Alergenos b={b} />;
    case "copiar": return <Copiar b={b} />;
    case "generador": return <Generador b={b} />;
    case "logros": return <Logros b={b} />;
  }
}
