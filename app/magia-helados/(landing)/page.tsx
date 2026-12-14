import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { asset } from '@/lib/rutas';
import { LINK_COMPRA, WHATSAPP_URL } from '@/productos/magia-helados/datos';
import Interacciones from '@/productos/magia-helados/landing/Interacciones';

const atributo = (u: string) => u.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/**
 * El contenido de la página es el HTML original (productos/magia-helados/landing/pagina.html).
 * Al compilar se le cargan los links de datos.ts, se ajustan las rutas de las fotos y se quitan los comentarios.
 */
function contenido(): string {
  let html = readFileSync(join(process.cwd(), 'productos/magia-helados/landing/pagina.html'), 'utf8');
  html = html.replace(/<!--[\s\S]*?-->/g, '');
  if (LINK_COMPRA) html = html.replaceAll('href="#" data-pago', `href="${atributo(LINK_COMPRA)}" data-pago`);
  if (WHATSAPP_URL) html = html.replaceAll('href="" data-whatsapp', `href="${atributo(WHATSAPP_URL)}" data-whatsapp`);
  html = html.replaceAll('="/magia-helados/', `="${asset('/magia-helados/')}`);
  return html;
}

export default function LandingHelados() {
  return (
    <>
      <div className="pagina" dangerouslySetInnerHTML={{ __html: contenido() }} />
      <Interacciones />
    </>
  );
}
