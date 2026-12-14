/* Tipos compartidos de la app */

export type Unidad = "g" | "ml" | "u";
export type UnidadEnvase = "g" | "kg" | "ml" | "l" | "u";
export type Modulo = 1 | 2 | 3 | 4;

export interface Receta {
  n: number;
  t: string;
  m: Modulo;
  d: string;
  prep: [string, string];
  cong: [string, string];
  rinde: [string, string];
  dif: string;
  ing: string[];
  pasos: string[];
  sec: string;
  cons: string;
  venta: string;
  /** Rendimiento en litros */
  L: number;
  /** Porciones de 125 ml */
  P: number;
  /** Ingredientes para costear: [nombre, cantidad, unidad, opcional] */
  c: [string, number, Unidad, boolean][];
  /** Alérgenos: leche, huevo, maní, frutos secos, gluten, alcohol */
  al: string[];
}

/* Partes de una receta que recibe cada pantalla */
export type RecetaTitulo = Pick<Receta, "n" | "t" | "m" | "al">;
export type RecetaCosteo = RecetaTitulo & Pick<Receta, "L" | "P" | "c">;
export type RecetaSugerida = Pick<Receta, "n" | "t" | "d" | "m">;
export type RecetaIndice = Pick<Receta, "n" | "t" | "d" | "m" | "dif" | "al"> & { rinde: string; q: string };
export type RecetaVecina = Pick<Receta, "n" | "t">;

export interface FilaIngrediente {
  nombre: string;
  usa: string;
  u: Unidad;
  env: string;
  envU: UnidadEnvase;
  precio: string;
}

export interface EstadoCosto {
  receta: number;
  ejemplo: boolean;
  ind: string;
  litros: string;
  merma: string;
  uni: string;
  uniOtro: string;
  pack: string;
  mult: number;
  redondear: boolean;
  precioManual: string;
  horas: string;
  filas: FilaIngrediente[];
}

export interface PrecioGuardado {
  env: string;
  envU: UnidadEnvase;
  precio: string;
}

export interface Ficha {
  id: string;
  nombre: string;
  costo: number;
  precio: number;
  receta: number;
  ml: number;
  fecha: string;
}

export interface Pedido {
  id: string;
  cliente: string;
  producto: string;
  cant: string;
  precio: string;
  costo: string;
  fecha: string;
  notas: string;
  pagado: boolean;
  entregado: boolean;
  creado?: number;
}

export interface Clienta {
  id: string;
  nombre: string;
  tel: string;
  zona: string;
  fav: string;
  notas: string;
  canjeados: number;
}

export interface Temporizador {
  clave: string;
  fin: number;
  pausa: number | null;
  titulo: string;
  cap: string;
  avisado: boolean;
}

export interface EstadoEquilibrio { fijos: string; gan: string; porTanda: string; meta: string }
export interface EstadoPorciones { receta: number; modo: "porciones" | "litros" | "envases"; cant: string; envMl: string; maquina: string }
export interface EstadoPromo { precio: string; costo: string; desc: string; combN: string; combP: string; sellos: string }
export interface EstadoMedida { cant: string; med: "taza" | "cda" | "cdita"; ing: string }
export interface EstadoMensaje { sabores: string[]; tam: string; dia: string; cierre: string }

/* ---------- Capítulos ---------- */
export interface Paso { titulo: string; txt: string; timer?: number; vueltas?: number; campo?: string }

export type Bloque =
  | { t: "cita"; txt: string; autor?: string }
  | { t: "texto"; titulo?: string; parrafos: string[]; boton?: [string, string] }
  | { t: "dato"; titulo: string; txt: string; boton?: [string, string] }
  | { t: "boton"; txt: string; accion?: "ejemplo-libro"; ir?: string }
  | { t: "tarjetas"; titulo: string; intro?: string; items: [string, string][] }
  | { t: "tabla"; titulo: string; cabeza: string[]; filas: string[][]; boton?: [string, string] }
  | { t: "checklist"; id: string; titulo: string; items: [string, string][]; reset?: string }
  | { t: "reflexion"; id: string; pregunta: string; ayuda?: string }
  | { t: "carrusel"; titulo: string; items: [string, string][]; numerado?: boolean }
  | { t: "quiz"; id: string; titulo: string; intro?: string; ops?: string[]; preguntas: [string, number, string, string[]?][]; resultados: [number, string, string][] }
  | { t: "test"; id: string; titulo: string; intro?: string; preguntas: [string, [string, number][]][]; resultados: [number, string, string][] }
  | { t: "pasos"; id: string; titulo: string; intro?: string; items: Paso[] }
  | { t: "selector"; titulo: string; intro?: string; opciones: [string, string, string][] }
  | { t: "alergenos"; titulo: string }
  | { t: "copiar"; titulo: string; items: string[] }
  | { t: "generador"; titulo: string }
  | { t: "logros"; titulo: string };

export interface Capitulo {
  id: string;
  corto: string;
  kicker: string;
  titulo: string;
  bajada: string;
  bloques: Bloque[];
}

export type CapIndice = Pick<Capitulo, "id" | "corto" | "kicker" | "titulo" | "bajada">;
