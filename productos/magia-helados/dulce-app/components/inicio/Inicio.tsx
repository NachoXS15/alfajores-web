"use client";
import { ArrowRight, Calculator, IceCreamCone, MessageCircle, Plus } from "lucide-react";
import { Link } from "@dulce/lib/enlaces";
import { useRouter } from "@dulce/lib/enlaces";
import { useMemo, useSyncExternalStore } from "react";
import { TOTAL_RECETAS } from "@dulce/data/constantes";
import { useDinero } from "@dulce/hooks/useDinero";
import { useProgreso } from "@dulce/hooks/useProgreso";
import { dejarBorrador } from "@dulce/lib/borrador";
import { pedidosPeriodo, totales } from "@dulce/lib/calculos";
import { hoyISO } from "@dulce/lib/formato";
import { useStore } from "@dulce/lib/store";
import type { RecetaSugerida } from "@dulce/lib/tipos";
import { useCapitulos } from "../datos/Contextos";
import { Barra, Res, Tarjeta } from "../ui/Basicos";
import { boton, ceja, chicoSuave, cont, gridRes, grilla2, h2, h3, numGrande } from "../ui/estilos";

const sinSuscripcion = () => () => {};

export function Inicio({ recetas }: { recetas: RecetaSugerida[] }) {
  const [nombre] = useStore("nombre");
  const [pedidos] = useStore("pedidos");
  const [fichas] = useStore("fichas");
  const [caps] = useStore("caps");
  const [hechas] = useStore("hechas");
  const capitulos = useCapitulos();
  const p = useProgreso();
  const plata = useDinero();
  const router = useRouter();
  // La fecha se muestra solo en el navegador (evita diferencias con el servidor)
  const fecha = useSyncExternalStore(
    sinSuscripcion,
    () => new Date().toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" }),
    () => "Hoy",
  );

  const pendientes = pedidos.filter((x) => !x.entregado).length;
  const mes = useMemo(() => totales(pedidosPeriodo(pedidos, "mes")), [pedidos]);
  const proximo = capitulos.find((c) => !caps.includes(c.id));
  const sugerida = hechas.length
    ? (recetas.find((r) => !hechas.includes(r.n) && r.m === 3) ?? recetas.find((r) => !hechas.includes(r.n)))
    : recetas.find((r) => r.n === 51);

  const nuevoPedido = () => {
    dejarBorrador({ fecha: hoyISO() });
    router.push("/pedidos");
  };

  return (
    <>
      <div className="mb-[1.4rem]">
        <p className={ceja}>{fecha}</p>
        <h1 className="text-[clamp(2.1rem,6vw,2.9rem)] font-bold">Hola{nombre ? ", " + nombre : ""}</h1>
        <p className="mt-[.6rem] mb-0 max-w-[62ch] text-[1.05rem] text-suave">Tu asistente de todos los días para cocinar, calcular y vender tus helados.</p>
      </div>

      <Tarjeta>
        <div className={cont}>
          <h2 className={h3 + " mb-0!"}>Tu avance</h2>
          <b className={numGrande}>{p.pct}%</b>
        </div>
        <Barra pct={p.pct} alto={10} />
        <p className={chicoSuave + " mt-[.6rem] mb-0"}>
          {p.caps} de {capitulos.length} capítulos completados · {p.hechas} de {TOTAL_RECETAS} recetas preparadas
        </p>
      </Tarjeta>

      <div className={gridRes(true) + " mb-4"}>
        <Res etiqueta="Pedidos pendientes" valor={pendientes} nota="para entregar" />
        <Res etiqueta="Ventas del mes" valor={plata(mes.vendido)} nota={`${plata(mes.porCobrar)} por cobrar`} />
        <Res etiqueta="Ganancia del mes" valor={plata(mes.ganancia)} nota="estimada" tipo={mes.ganancia > 0 ? "verde" : ""} />
        <Res etiqueta="Fichas de costo" valor={fichas.length} nota="productos calculados" />
      </div>

      <h2 className={h2}>Accesos rápidos</h2>
      <div className={grilla2 + " mb-[1.2rem]"}>
        <Link href="/calculadora" className={boton()}>
          <Calculator aria-hidden />
          Calcular costo y precio
        </Link>
        <button type="button" className={boton({ v: "sec" })} onClick={nuevoPedido}>
          <Plus aria-hidden />
          Nuevo pedido
        </button>
        <Link href="/calculadora/porciones" className={boton({ v: "sec" })}>
          <IceCreamCone aria-hidden />
          Porciones y tandas
        </Link>
        <Link href="/aprender/promocion" className={boton({ v: "sec" })}>
          <MessageCircle aria-hidden />
          Mensaje de la semana
        </Link>
      </div>

      <div className={grilla2}>
        {proximo ? (
          <Tarjeta className="mb-0!">
            <p className={ceja}>Tu próximo paso</p>
            <h3 className={h2 + " text-[1.5rem]!"}>{proximo.titulo}</h3>
            <p className="text-suave">{proximo.bajada}</p>
            <Link href={"/aprender/" + proximo.id} className={boton({ v: "linea", chico: true })}>
              Seguir aprendiendo <ArrowRight aria-hidden />
            </Link>
          </Tarjeta>
        ) : (
          <Tarjeta className="mb-0!">
            <p className={ceja}>¡Completaste todo!</p>
            <h3 className={h2 + " text-[1.5rem]!"}>Leíste los {capitulos.length} capítulos</h3>
            <p className="text-suave">Ahora, a la cocina y a vender.</p>
          </Tarjeta>
        )}
        {sugerida && (
          <Tarjeta className="mb-0!">
            <p className={ceja}>{hechas.length ? "Receta sugerida" : "Tu primera receta"}</p>
            <h3 className={h2 + " text-[1.5rem]!"}>
              {sugerida.n}. {sugerida.t}
            </h3>
            <p className="text-suave">{hechas.length ? sugerida.d : "Lleva cuatro ingredientes, no necesita máquina y sale perfecta."}</p>
            <Link href={"/recetas/" + sugerida.n} className={boton({ v: "linea", chico: true })}>
              Ver la receta <ArrowRight aria-hidden />
            </Link>
          </Tarjeta>
        )}
      </div>
    </>
  );
}
