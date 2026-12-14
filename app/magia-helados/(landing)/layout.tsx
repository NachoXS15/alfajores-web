import type { Metadata, Viewport } from 'next';
import Clarity from '@/components/Clarity';
import { DOMINIO } from '@/lib/site';
import { texto, titulo } from '@dulce/fuentes';
import './landing.css';

// ✏️ SEO: título y descripción que aparecen en Google y al compartir
export const metadata: Metadata = {
  metadataBase: new URL(DOMINIO),
  title: 'La Magia de los Helados | 60 recetas para emprender desde casa',
  description:
    'Recetario con 60 helados artesanales explicados paso a paso + bonus de 20 helados sin gluten. Aprendé a prepararlos, calcular costos y dar tus primeros pasos para emprender desde casa.',
  openGraph: {
    type: 'website',
    title: 'La Magia de los Helados',
    description: 'En sólo 7 días, crea tu propio emprendimiento de helados artesanales.',
    images: ['/magia-helados/media/kit.jpg'],
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍦</text></svg>",
  },
};

export const viewport: Viewport = { themeColor: '#8c2f47', viewportFit: 'cover' };

export default function LandingHeladosLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${titulo.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que hay JavaScript antes de pintar (activa las animaciones de entrada) */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
        <Clarity />
      </head>
      <body>{children}</body>
    </html>
  );
}
