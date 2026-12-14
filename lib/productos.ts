// Productos que aparecen en la portada (/). Para sumar uno nuevo:
//   1. Creá su landing en app/<ruta>/(landing)/ y sus bonos en app/<ruta>/<bono>/
//   2. Agregá la ruta en lib/rutas.ts
//   3. Sumalo a esta lista
import type { Ruta } from './rutas';

export type Producto = {
  ruta: Ruta;
  nombre: string;
  tipo: string;
  descripcion: string;
  /** Imagen de /public */
  imagen: string;
  color: string;
  bonos: { ruta: Ruta; nombre: string }[];
};

export const PRODUCTOS: Producto[] = [
  {
    ruta: 'alfajores',
    nombre: 'Alfajores Irresistibles',
    tipo: 'Curso online',
    descripcion: 'Aprendé a hacer alfajores de distintos sabores desde tu casa y empezá tu emprendimiento.',
    imagen: '/alfajores/media/producto.jpg',
    color: '#c04d28',
    bonos: [
      { ruta: 'emprendimiento', nombre: 'Mi Emprendimiento Dulce' },
      { ruta: 'catalogo', nombre: 'Mi Catálogo Dulce' },
    ],
  },
  {
    ruta: 'helados',
    nombre: 'La magia de los helados',
    tipo: 'Ebook + bonos',
    descripcion: '60 helados artesanales paso a paso, un bonus de 20 helados sin gluten y la Dulce app para calcular costos y precios.',
    imagen: '/magia-helados/media/kit.jpg',
    color: '#8c2f47',
    bonos: [{ ruta: 'dulceApp', nombre: 'Dulce app' }],
  },
];
