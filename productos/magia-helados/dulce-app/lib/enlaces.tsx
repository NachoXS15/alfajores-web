"use client";
/*
 * Navegación de la Dulce app dentro del sitio Emprende Dulce.
 *
 * La app vive en /magia-helados/dulce-app/, pero su código usa rutas cortas ("/recetas/5", "/calculadora").
 * Estos reemplazos de Link, useRouter y usePathname agregan y quitan el prefijo solos,
 * así el resto de la app no necesita saber dónde está publicada.
 */
import NextLink from "next/link";
import { usePathname as usePathnameNext, useRouter as useRouterNext } from "next/navigation";
import { useMemo, type ComponentProps } from "react";

/** Carpeta del sitio donde vive la app */
export const BASE_APP = "/magia-helados/dulce-app";

const EXTERNA = /^([a-z][a-z0-9+.-]*:|#|\/\/)/i;

/** "/recetas/5" → "/magia-helados/dulce-app/recetas/5" (los links externos quedan igual) */
export function enApp(ruta: string): string {
  if (EXTERNA.test(ruta) || ruta.startsWith(BASE_APP + "/") || ruta === BASE_APP) return ruta;
  return BASE_APP + (ruta.startsWith("/") ? ruta : "/" + ruta);
}

type PropsLink = Omit<ComponentProps<typeof NextLink>, "href"> & { href: string };

/** Igual que el Link de Next, con la ruta corta de la app */
export function Link({ href, ...resto }: PropsLink) {
  return <NextLink href={enApp(href)} {...resto} />;
}

/** Ruta actual dentro de la app, sin el prefijo ni la barra final: "/", "/recetas/5"… */
export function usePathname(): string {
  const completa = usePathnameNext() || "/";
  const sinBase = completa === BASE_APP || completa.startsWith(BASE_APP + "/") ? completa.slice(BASE_APP.length) : completa;
  return sinBase.replace(/\/+$/, "") || "/";
}

/** useRouter con rutas cortas de la app */
export function useRouter() {
  const router = useRouterNext();
  return useMemo(
    () => ({
      ...router,
      push: (ruta: string, op?: Parameters<typeof router.push>[1]) => router.push(enApp(ruta), op),
      replace: (ruta: string, op?: Parameters<typeof router.replace>[1]) => router.replace(enApp(ruta), op),
      prefetch: (ruta: string, op?: Parameters<typeof router.prefetch>[1]) => router.prefetch(enApp(ruta), op),
    }),
    [router],
  );
}
