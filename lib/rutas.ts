// Todas las rutas del sitio en un solo lugar.
// Cada producto vive en su carpeta: /<producto>/ es su landing y /<producto>/<bono>/ sus apps o bonos.
// Si el sitio se publica en una subcarpeta (BASE_PATH=/tienda), el prefijo se agrega solo.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const RUTAS = {
  inicio: '/',
  // Alfajores Irresistibles (curso)
  alfajores: '/alfajores/',
  emprendimiento: '/alfajores/emprendimiento/',
  catalogo: '/alfajores/catalogo/',
  // La magia de los helados (ebook)
  helados: '/magia-helados/',
  dulceApp: '/magia-helados/dulce-app/',
} as const;

export type Ruta = keyof typeof RUTAS;

/** Dirección de una página del sitio, para usar en <a href>. */
export const pagina = (r: Ruta): string => BASE + RUTAS[r];

/** Dirección de un archivo de /public (imágenes, apps estáticas). */
export const asset = (p: string): string => BASE + p;

/** Herramientas estáticas de Alfajores (public/alfajores/apps/), cargadas dentro de su página. */
export const appSrc = (r: 'emprendimiento' | 'catalogo'): string => asset(`/alfajores/apps/${r}/index.html`);
