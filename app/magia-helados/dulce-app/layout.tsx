import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { AppShell } from "@dulce/components/shell/AppShell";
import { indiceCapitulos } from "@dulce/data/capitulos";
import { texto, titulo } from "@dulce/fuentes";
import "@dulce/globals.css";

export const metadata: Metadata = {
  title: { default: "Dulce app · Emprende Dulce", template: "%s · Dulce app" },
  description:
    "La app de La magia de los helados: calculá costos, precios, ganancias y porciones, organizá tus pedidos y clientas, y aprendé paso a paso.",
  applicationName: "Dulce app",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#8c2f47",
};

/* Aplica el tema guardado antes de pintar (evita el parpadeo del modo noche) */
const temaGuardado = `try{var t=JSON.parse(localStorage.getItem("dulce_tema")||"null");if(t==="oscuro")document.documentElement.setAttribute("data-tema","oscuro")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" data-tema="claro" className={`${titulo.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: temaGuardado }} />
      </head>
      <body>
        <AppShell capitulos={indiceCapitulos()}>{children}</AppShell>
      </body>
    </html>
  );
}
