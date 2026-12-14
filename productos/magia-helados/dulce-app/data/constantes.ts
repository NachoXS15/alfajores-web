/* Constantes de la app */
import { BookOpen, Calculator, ClipboardList, House, IceCreamCone, type LucideIcon } from "lucide-react";
import type { EstadoCosto, Modulo, Unidad, UnidadEnvase } from "@dulce/lib/tipos";

/** Navegación principal: [ruta, texto corto, texto largo, ícono] */
export const NAV: readonly (readonly [string, string, string, LucideIcon])[] = [
  ["/", "Inicio", "Inicio", House],
  ["/calculadora", "Calcular", "Calculadora", Calculator],
  ["/recetas", "Recetas", "Recetario", IceCreamCone],
  ["/pedidos", "Pedidos", "Pedidos y clientas", ClipboardList],
  ["/aprender", "Aprender", "Aprender", BookOpen],
];

export const TOTAL_RECETAS = 60;

export const MODULOS: Record<Modulo, string> = {
  1: "Cremosos",
  2: "Frutas al agua",
  3: "Económicos para vender",
  4: "Sin máquina",
};

export const TABS_CALC = [
  ["/calculadora", "Costo y precio", "Costo y precio de venta"],
  ["/calculadora/vender", "¿Cuántos vender?", "¿Cuántos necesito vender?"],
  ["/calculadora/porciones", "Porciones y tandas", "Porciones y tandas"],
  ["/calculadora/promociones", "Promociones", "Promociones y combos"],
  ["/calculadora/medidas", "Medidas", "Conversor de medidas"],
] as const;

export const TABS_PEDIDOS = [
  ["/pedidos", "Pedidos"],
  ["/pedidos/clientas", "Clientas"],
  ["/pedidos/resumen", "Resumen"],
] as const;

export const UNIDADES_ENV: Record<Unidad, UnidadEnvase[]> = { g: ["g", "kg"], ml: ["ml", "l"], u: ["u"] };

export const ENVASES: [string, string][] = [
  ["125", "Vasito de 125 ml (1 porción)"],
  ["200", "Vasito de 200 ml"],
  ["500", "Pote de ½ litro"],
  ["1000", "Pote de 1 litro"],
  ["otro", "Otro tamaño…"],
];

/** El ejemplo del libro: Vainilla económico (receta 36), con los precios inventados del ebook */
export const EJEMPLO_LIBRO: EstadoCosto = {
  receta: 36, ejemplo: true, ind: "15", litros: "1,3", merma: "3", uni: "125", uniOtro: "", pack: "180",
  mult: 2.8, redondear: true, precioManual: "", horas: "3",
  filas: [
    { nombre: "Leche entera", usa: "1000", u: "ml", env: "1", envU: "l", precio: "1500" },
    { nombre: "Leche en polvo", usa: "60", u: "g", env: "800", envU: "g", precio: "9000" },
    { nombre: "Azúcar", usa: "180", u: "g", env: "1", envU: "kg", precio: "1200" },
    { nombre: "Maicena", usa: "35", u: "g", env: "500", envU: "g", precio: "1800" },
    { nombre: "Esencia de vainilla", usa: "10", u: "ml", env: "100", envU: "ml", precio: "1500" },
    { nombre: "Glucosa", usa: "20", u: "g", env: "500", envU: "g", precio: "3000" },
  ],
};

/** Medidas caseras en ml */
export const MEDIDAS = { taza: 240, cda: 15, cdita: 5 } as const;

/** Gramos por taza según el libro (null = líquido, se expresa en ml) */
export const DENSIDADES: [string, string, number | null][] = [
  ["liquido", "Líquidos (leche, agua, crema, jugo)", null],
  ["azucar", "Azúcar", 200],
  ["polvo", "Leche en polvo", 110],
  ["impalpable", "Azúcar impalpable", 120],
  ["maicena", "Maicena", 160],
  ["cacao", "Cacao amargo", 112],
];

/** Alérgenos del libro: [clave, nombre, dónde aparece] */
export const ALERGENOS: [string, string, string][] = [
  ["leche", "Leche", "Casi todas, salvo los sorbetes del módulo 2 (la 26, sin los chips) y las n.º 41 y 42."],
  ["huevo", "Huevo", "Vainilla clásica (1), Café (9) y Sambayón (13)."],
  ["maní", "Maní", "Marroc (15), Maní (46) y, opcional, Banana y cacao (56)."],
  ["frutos secos", "Frutos secos", "Crema de avellanas (16) y Chocolate con almendras (18)."],
  ["gluten", "Gluten", "Recetas con galletitas: 7, 20, 49 y 55."],
  ["soja", "Soja y otros", "Pueden estar en chocolates y galletitas: leé siempre la etiqueta."],
];

export const FILTROS_RECETAS: [string, string][] = [
  ["todas", "Todas"], ["m1", "Cremosos"], ["m2", "Frutas al agua"], ["m3", "Para vender"], ["m4", "Sin máquina"],
  ["fav", "Favoritas"], ["hechas", "Ya las hice"], ["pend", "Me faltan"],
  ["sinleche", "Sin lácteos"], ["singluten", "Sin gluten"], ["sinhuevo", "Sin huevo"],
];
