"use client";
import { Check, IceCreamCone, SlidersHorizontal } from "lucide-react";
import { Link } from "@dulce/lib/enlaces";
import { usePathname } from "@dulce/lib/enlaces";
import { NAV } from "@dulce/data/constantes";
import { cx } from "@dulce/lib/cx";
import { useStore } from "@dulce/lib/store";
import { useCapitulos } from "../datos/Contextos";
import { botonIcono } from "../ui/estilos";
import { BotonTema } from "./BotonTema";

/** ¿Esta ruta pertenece a la sección? ("/recetas/5" pertenece a "/recetas") */
export function enSeccion(ruta: string, seccion: string): boolean {
  return seccion === "/" ? ruta === "/" : ruta === seccion || ruta.startsWith(seccion + "/");
}

const itemLateral = (activo: boolean) =>
  cx(
    "flex w-full items-center gap-3 rounded-[14px] px-[.8rem] text-left no-underline transition-colors duration-150",
    activo ? "bg-acento text-white" : "text-tinta hover:bg-acento-suave",
  );

/** Barra lateral (compu) */
export function Lateral() {
  const ruta = usePathname();
  const [caps] = useStore("caps");
  const capitulos = useCapitulos();
  return (
    <aside
      aria-label="Navegación"
      className="fixed inset-y-0 left-0 z-[35] hidden w-[268px] flex-col overflow-y-auto border-r border-linea bg-superficie px-[.9rem] pt-[1.2rem] pb-4 lg:flex print:hidden"
    >
      <Link href="/" className="flex items-center gap-2 px-[.6rem] pt-[.2rem] pb-[1.2rem] font-titulo text-[1.8rem] font-bold text-acento-txt no-underline">
        <IceCreamCone className="size-7" aria-hidden />
        Dulce app
      </Link>
      <nav className="flex flex-col gap-[.2rem]">
        {NAV.map(([href, , largo, Ico]) => {
          const activo = enSeccion(ruta, href);
          return (
            <Link key={href} href={href} className={cx(itemLateral(activo), "py-[.55rem] font-medium")} aria-current={activo ? "page" : undefined}>
              <Ico className="size-[22px]" aria-hidden />
              <span>{largo}</span>
            </Link>
          );
        })}
      </nav>
      <nav className="mt-[.6rem] flex flex-col gap-[.2rem] border-t border-linea pt-[.6rem]" aria-label="Capítulos">
        <p className="mx-[.8rem] mt-[.2rem] mb-[.4rem] text-[.72rem] font-semibold tracking-[.14em] text-suave uppercase">Capítulos</p>
        {capitulos.map((c) => {
          const href = "/aprender/" + c.id;
          return (
            <Link key={c.id} href={href} className={cx(itemLateral(ruta === href), "py-[.4rem] text-[.9rem]")}>
              <span>{c.corto}</span>
              {caps.includes(c.id) && <Check className={cx("ml-auto size-[18px]", ruta === href ? "text-white" : "text-exito")} aria-label="completado" />}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto flex gap-2 pt-4">
        <BotonTema conTexto />
        <Link href="/ajustes" className={botonIcono()} aria-label="Ajustes">
          <SlidersHorizontal aria-hidden />
        </Link>
      </div>
    </aside>
  );
}

/** Barra inferior (celular) */
export function NavInferior() {
  const ruta = usePathname();
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-linea bg-superficie pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_-24px_rgb(0_0_0/.4)] lg:hidden print:hidden"
    >
      {NAV.map(([href, corto, , Ico]) => {
        const activo = enSeccion(ruta, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={activo ? "page" : undefined}
            className={cx("flex min-h-[68px] flex-col items-center justify-center gap-[3px] text-[.72rem] font-medium no-underline", activo ? "text-acento-txt" : "text-suave")}
          >
            <Ico className="size-[22px]" strokeWidth={activo ? 2.4 : 2} aria-hidden />
            <span>{corto}</span>
          </Link>
        );
      })}
    </nav>
  );
}
