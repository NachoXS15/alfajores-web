import type { Metadata, Viewport } from 'next';
import Clarity from '@/components/Clarity';
import { asset } from '@/lib/rutas';
import { DOMINIO } from '@/lib/site';
import { texto, titulo } from '@dulce/fuentes';
import './landing.css';

const descripcion =
  '60 recetas de helados artesanales para hacer en casa, con o sin máquina, y la Dulce app para calcular costos, precios y organizar tus pedidos.';

export const metadata: Metadata = {
  metadataBase: new URL(DOMINIO),
  title: 'La magia de los helados | Ebook de helados artesanales + Dulce app',
  description: descripcion,
  openGraph: { title: 'La magia de los helados', description: descripcion, type: 'website', locale: 'es_AR' },
  icons: { icon: asset('/magia-helados/dulce-app/icon.svg') },
};

export const viewport: Viewport = { themeColor: '#8c2f47' };

export default function LandingHeladosLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${titulo.variable} ${texto.variable}`}>
      <head>
        <Clarity />
      </head>
      <body>{children}</body>
    </html>
  );
}
