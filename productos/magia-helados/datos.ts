// La magia de los helados: textos y links editables de la landing (/magia-helados/).

// Link de pago (Hotmart u otro). Mientras esté vacío, los botones de compra abren WhatsApp con un mensaje armado.
export const PAGO_URL = '';

// Precio a mostrar en la landing. Vacío = no se muestra. Ejemplos: 'USD 9,90' o '$ 9.900'.
export const PRECIO = '';
// Precio anterior tachado (opcional). Usalo solo si es un precio real que existió.
export const PRECIO_ANTES = '';

export const WHATSAPP_URL =
  'https://wa.me/5493518923199?text=' +
  encodeURIComponent('¡Hola! Me interesa el ebook La magia de los helados. ¿Me pasás más información?');

/** Botón de compra: link de pago si existe; si no, consulta por WhatsApp. */
export const COMPRA = PAGO_URL
  ? { href: PAGO_URL, texto: 'Quiero mi ebook' }
  : { href: WHATSAPP_URL, texto: 'Quiero mi ebook' };

/** Debajo del botón de compra. Revisá que sea cierto para tu forma de venta. */
export const NOTA_COMPRA = 'Ebook + Dulce app · Acceso inmediato después del pago';

export const MODULOS_TEXTO: Record<number, string> = {
  1: 'Los clásicos de heladería con base de leche y crema: sedosos y bien cremosos.',
  2: 'Sorbetes de fruta, frescos y livianos. Casi todos sin lácteos.',
  3: 'Recetas rendidoras pensadas para costear bien y vender con margen.',
  4: 'Para hacer con lo que ya tenés en la cocina, sin máquina de helados.',
};

export const PREGUNTAS: { p: string; r: string }[] = [
  {
    p: '¿Necesito máquina de helados?',
    r: 'No. Hay 10 recetas pensadas para hacer sin máquina, y las de los otros módulos también salen con el método del batido, que el libro explica paso a paso (y la app te acompaña con temporizadores).',
  },
  {
    p: '¿Qué es la Dulce app?',
    r: 'Es la app que acompaña al ebook. Abre en el navegador del celular o la compu, sin instalar nada: calculadora de costos y precios, porciones, promociones, las 60 recetas con filtros, pedidos y clientas, y los capítulos con ejercicios interactivos.',
  },
  {
    p: '¿Dónde quedan guardados mis datos de la app?',
    r: 'En tu propio celular o compu. No hace falta crear una cuenta. Desde Ajustes podés descargar una copia de seguridad y restaurarla en otro dispositivo.',
  },
  {
    p: '¿Hay recetas sin lácteos, sin gluten o sin huevo?',
    r: 'Sí. Cada receta indica sus alérgenos y el recetario de la app tiene filtros para ver solo las recetas sin lácteos, sin gluten o sin huevo.',
  },
  {
    p: '¿Me sirve si quiero vender helados?',
    r: 'Sí, esa es la idea. El libro tiene capítulos de higiene y manipulación, conservación y packaging, costos y precios, cómo arrancar tu emprendimiento y cómo promocionarlo. Los requisitos legales cambian según tu ciudad: consultá en la oficina de bromatología de tu municipio.',
  },
];
