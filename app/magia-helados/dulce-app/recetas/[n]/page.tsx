import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetalleReceta } from "@dulce/components/recetas/DetalleReceta";
import { RECETAS, receta } from "@dulce/data/recetas";

type Props = { params: Promise<{ n: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return RECETAS.map((r) => ({ n: String(r.n) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n } = await params;
  const r = receta(Number(n));
  return { title: r ? r.t : "Receta" };
}

/* Cada receta llega sola (no las 60): la página pesa poco y abre al toque */
export default async function PaginaReceta({ params }: Props) {
  const { n } = await params;
  const r = receta(Number(n));
  if (!r) notFound();
  const vecina = (x: number) => {
    const v = receta(x);
    return v ? { n: v.n, t: v.t } : undefined;
  };
  return <DetalleReceta r={r} ant={vecina(r.n - 1)} sig={vecina(r.n + 1)} />;
}
