import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Capitulo } from "@dulce/components/aprender/Capitulo";
import { ProveedorRecetas } from "@dulce/components/datos/Contextos";
import { CAPITULOS, capitulo } from "@dulce/data/capitulos";
import { recetasTitulos } from "@dulce/data/recetas";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CAPITULOS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: capitulo(id)?.titulo ?? "Capítulo" };
}

/* Cada capítulo llega solo; las recetas, únicamente si algún bloque las usa (alérgenos, mensaje) */
export default async function PaginaCapitulo({ params }: Props) {
  const { id } = await params;
  const cap = capitulo(id);
  if (!cap) notFound();
  const usaRecetas = cap.bloques.some((b) => b.t === "alergenos" || b.t === "generador");
  return (
    <ProveedorRecetas recetas={usaRecetas ? recetasTitulos() : []}>
      <Capitulo cap={cap} />
    </ProveedorRecetas>
  );
}
