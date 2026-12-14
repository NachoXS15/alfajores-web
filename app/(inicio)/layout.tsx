import type { Metadata } from 'next';
import Clarity from '@/components/Clarity';
import { DOMINIO } from '@/lib/site';
import { texto, titulo } from '@dulce/fuentes';
import './inicio.css';

const descripcion = 'Cursos, recetarios y herramientas para emprender con lo dulce desde tu casa.';

export const metadata: Metadata = {
  metadataBase: new URL(DOMINIO),
  title: 'Emprende Dulce | Cursos y recetarios para emprender con lo dulce',
  description: descripcion,
  openGraph: { title: 'Emprende Dulce', description: descripcion, type: 'website', locale: 'es_AR' },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧁</text></svg>",
  },
};

export default function InicioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${titulo.variable} ${texto.variable}`}>
      <head>
        <Clarity />
      </head>
      <body>{children}</body>
    </html>
  );
}
