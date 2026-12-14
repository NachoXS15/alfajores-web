import localFont from "next/font/local";

/*
 * Tipografías de la marca: Cormorant Garamond (títulos) + Jost (texto).
 * Los archivos están en ./fuentes (versión variable, caracteres latinos), así el sitio
 * se compila sin depender de Google Fonts y el celular las baja desde tu propio dominio.
 * Licencia SIL Open Font License (ver fuentes/LICENCIA-OFL.txt).
 */
export const titulo = localFont({
  src: [
    { path: "./fuentes/cormorant-garamond.woff2", weight: "300 700", style: "normal" },
    { path: "./fuentes/cormorant-garamond-italica.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--fuente-titulo",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const texto = localFont({
  src: [{ path: "./fuentes/jost.woff2", weight: "100 900", style: "normal" }],
  variable: "--fuente-texto",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});
