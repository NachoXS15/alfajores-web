"use client";
import { Check, Plus, Trash2, TriangleAlert } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { ENVASES } from "@dulce/data/constantes";
import { useCalculadora } from "@dulce/hooks/useCalculadora";
import { useDinero, useMoneda } from "@dulce/hooks/useDinero";
import { calcularCosto, clavePrecio, costoInicial, filaVacia } from "@dulce/lib/calculos";
import { fmt, hoyISO, uid } from "@dulce/lib/formato";
import { guardar, leer, useStore } from "@dulce/lib/store";
import type { EstadoCosto, FilaIngrediente as Fila, RecetaCosteo } from "@dulce/lib/tipos";
import { useRecetasCosteo } from "../datos/Contextos";
import { Aviso, Res, Tarjeta } from "../ui/Basicos";
import { Campo, CampoPlata, Entrada, Selector } from "../ui/Campos";
import { Tilde } from "../ui/Check";
import { boton, botonIcono, chicoSuave, fila2, filaBotones, gridRes, h2 } from "../ui/estilos";
import { OpcionesRecetas } from "../ui/SelectorReceta";
import { useToast } from "../shell/Toast";
import { FilaIngrediente } from "./FilaIngrediente";

/** Busca una receta dentro de la calculadora */
export function useBuscarReceta() {
  const recetas = useRecetasCosteo();
  return useCallback((n: number): RecetaCosteo | undefined => recetas.find((r) => r.n === n), [recetas]);
}

/** Costo de la tanda, costo por unidad, precio de venta y ganancia (método del libro) */
export function CostoPrecio() {
  const [guardado, setCalc] = useStore("calc");
  const [precios] = useStore("precios");
  const [fichas, setFichas] = useStore("fichas");
  const moneda = useMoneda();
  const plata = useDinero();
  const toast = useToast();
  const buscar = useBuscarReceta();
  const { cargarEjemplo } = useCalculadora();
  const [nombreFicha, setNombreFicha] = useState("");

  const c: EstadoCosto = useMemo(() => guardado ?? costoInicial(buscar(36), precios), [guardado, precios, buscar]);
  const r = useMemo(() => calcularCosto(c), [c]);
  const cambiar = (cambios: Partial<EstadoCosto>) => setCalc({ ...c, ...cambios });

  /* Callbacks estables para las filas: leen el último estado guardado, no el del dibujo anterior */
  const actual = useCallback(() => leer("calc") ?? costoInicial(buscar(36), leer("precios")), [buscar]);
  const cambiarFila = useCallback(
    (i: number, cambios: Partial<Fila>) => {
      const previo = actual();
      const filas = previo.filas.map((f, j) => (j === i ? { ...f, ...cambios } : f));
      setCalc({ ...previo, filas });
      const f = filas[i];
      if (("env" in cambios || "envU" in cambios || "precio" in cambios) && f.nombre.trim() && (!previo.ejemplo || "precio" in cambios)) {
        // Los precios que cargás se recuerdan para tus próximas recetas
        guardar("precios", { ...leer("precios"), [clavePrecio(f.nombre)]: { env: f.env, envU: f.envU, precio: f.precio } });
      }
    },
    [actual, setCalc],
  );
  const quitarFila = useCallback(
    (i: number) => {
      const previo = actual();
      setCalc({ ...previo, filas: previo.filas.filter((_, j) => j !== i) });
    },
    [actual, setCalc],
  );

  const elegirReceta = (n: number) => setCalc(costoInicial(buscar(n), leer("precios")));
  const r0 = buscar(c.receta);
  const placeholderFicha = `${r0 ? r0.t : "Mi producto"} · ${r.uniMl ? fmt(r.uniMl) + " ml" : ""}`;

  const guardarFicha = () => {
    if (!Number.isFinite(r.costoUni) || !(r.precio > 0)) {
      toast("Completá los datos para poder guardar la ficha.");
      return;
    }
    const nombre = (nombreFicha || placeholderFicha).trim();
    const datos = { nombre, costo: Math.round(r.costoUni * 100) / 100, precio: Math.round(r.precio * 100) / 100, receta: c.receta, ml: r.uniMl, fecha: hoyISO() };
    const existe = fichas.find((f) => f.nombre.toLowerCase() === nombre.toLowerCase());
    setFichas(existe ? fichas.map((f) => (f.id === existe.id ? { ...f, ...datos } : f)) : [{ id: uid(), ...datos }, ...fichas]);
    setNombreFicha("");
    toast(existe ? "Ficha actualizada." : "¡Ficha guardada! Ya la podés usar en tus pedidos.");
  };

  return (
    <>
      <Tarjeta>
        <Campo etiqueta="Receta" htmlFor="c-receta">
          <Selector id="c-receta" value={c.receta} onChange={(e) => elegirReceta(+e.target.value)}>
            <OpcionesRecetas conPropia />
          </Selector>
        </Campo>
        <div className={filaBotones}>
          <button type="button" className={boton({ v: "linea", chico: true })} onClick={cargarEjemplo}>
            Cargar el ejemplo del libro
          </button>
          <button type="button" className={boton({ v: "linea", chico: true })} onClick={() => elegirReceta(c.receta)}>
            Volver a cargar la receta
          </button>
        </div>
        {c.ejemplo ? (
          <Aviso>Estos son los precios de ejemplo del libro (receta 36). Reemplazalos por los de tu zona.</Aviso>
        ) : (
          <p className={chicoSuave + " mt-[.7rem] mb-0"}>Completá el envase y su precio. Los precios que cargues se recuerdan para tus próximas recetas.</p>
        )}
      </Tarjeta>

      <h2 className={h2}>1. Ingredientes</h2>
      <p className={chicoSuave}>La cuenta del libro: precio del envase ÷ cantidad del envase × cantidad que usás. Las pizcas no se cuentan.</p>
      <div>
        {c.filas.map((f, i) => (
          <FilaIngrediente key={i} i={i} fila={f} moneda={moneda} dinero={plata} onCambio={cambiarFila} onQuitar={quitarFila} />
        ))}
      </div>
      <button type="button" className={boton({ v: "sec", chico: true }) + " mb-[1.2rem]"} onClick={() => cambiar({ filas: [...c.filas, filaVacia()] })}>
        <Plus aria-hidden />
        Agregar ingrediente
      </button>

      <Tarjeta>
        <h2 className={h2}>2. Tanda y rendimiento</h2>
        <div className={fila2}>
          <Campo etiqueta="Gas, luz y limpieza (%)" htmlFor="c-ind" ayuda="El libro sugiere entre 10 y 15 %.">
            <Entrada id="c-ind" inputMode="decimal" value={c.ind} onChange={(e) => cambiar({ ind: e.target.value })} />
          </Campo>
          <Campo etiqueta="Rinde (litros)" htmlFor="c-litros">
            <Entrada id="c-litros" inputMode="decimal" value={c.litros} onChange={(e) => cambiar({ litros: e.target.value })} />
          </Campo>
          <Campo etiqueta="Merma (%)" htmlFor="c-merma" ayuda="Lo que queda en la máquina y la cuchara.">
            <Entrada id="c-merma" inputMode="decimal" value={c.merma} onChange={(e) => cambiar({ merma: e.target.value })} />
          </Campo>
          <Campo etiqueta="Vendés en" htmlFor="c-uni">
            <Selector id="c-uni" value={c.uni} onChange={(e) => cambiar({ uni: e.target.value })}>
              {ENVASES.map(([v, t]) => (
                <option key={v} value={v}>
                  {t}
                </option>
              ))}
            </Selector>
          </Campo>
          {c.uni === "otro" && (
            <Campo etiqueta="Tamaño (ml)" htmlFor="c-uniotro">
              <Entrada id="c-uniotro" inputMode="decimal" value={c.uniOtro} onChange={(e) => cambiar({ uniOtro: e.target.value })} />
            </Campo>
          )}
          <Campo etiqueta="Packaging por unidad" htmlFor="c-pack" ayuda="Envase, tapa, cucharita, etiqueta.">
            <CampoPlata id="c-pack" valor={c.pack} onCambio={(v) => cambiar({ pack: v })} moneda={moneda} placeholder="0" />
          </Campo>
        </div>
      </Tarjeta>

      <Tarjeta>
        <h2 className={h2}>3. Precio de venta</h2>
        <Campo
          etiqueta={
            <>
              Multiplicador: <b>{fmt(c.mult, 1)}</b>
            </>
          }
          htmlFor="c-mult"
          ayuda="El libro sugiere multiplicar el costo total por un número entre 2,5 y 3."
        >
          <input type="range" id="c-mult" min={1.5} max={4} step={0.1} value={c.mult} onChange={(e) => cambiar({ mult: +e.target.value })} className="min-h-12 w-full accent-acento" />
        </Campo>
        <Tilde marcada={c.redondear} onCambio={(v) => cambiar({ redondear: v })} texto="Redondear el precio" sub="Un precio redondo es más fácil de comunicar." />
        <div className={fila2}>
          <Campo etiqueta="O poné tu propio precio" htmlFor="c-manual">
            <CampoPlata id="c-manual" valor={c.precioManual} onCambio={(v) => cambiar({ precioManual: v })} moneda={moneda} placeholder="Opcional" />
          </Campo>
          <Campo etiqueta="Horas de trabajo por tanda" htmlFor="c-horas">
            <Entrada id="c-horas" inputMode="decimal" value={c.horas} onChange={(e) => cambiar({ horas: e.target.value })} />
          </Campo>
        </div>
      </Tarjeta>

      <Tarjeta id="c-res">
        <h2 className={h2}>Resultado</h2>
        <div className={gridRes(true)}>
          <Res etiqueta="Ingredientes" valor={plata(r.ing)} nota={`+ ${fmt(r.indP)} % indirectos: ${plata(r.ind)}`} />
          <Res etiqueta="Costo de la tanda" valor={plata(r.tanda)} nota={`≈ ${fmt(r.litros, 2)} litros`} />
          <Res etiqueta="Unidades" valor={r.unidades || "—"} nota={`de ${fmt(r.uniMl)} ml, con ${fmt(r.merma)} % de merma`} />
          <Res etiqueta="Costo por unidad" valor={plata(r.costoUni)} nota={`helado + ${plata(r.pack)} de packaging`} />
          <Res etiqueta="Precio de venta" valor={plata(r.precio)} nota={r.manual ? "tu precio" : "sugerido: " + plata(r.sugerido)} tipo="destacado" />
          <Res etiqueta="Ganás por unidad" valor={plata(r.gan)} nota={`margen ${Number.isFinite(r.margen) ? fmt(r.margen, 0) + " %" : "—"}`} tipo={r.gan > 0 ? "verde" : "rojo"} />
          <Res etiqueta="Ganancia de la tanda" valor={plata(r.ganTanda)} nota={`${r.unidades || 0} unidades`} tipo={r.ganTanda > 0 ? "verde" : ""} />
          <Res etiqueta="Ganancia por hora" valor={plata(r.porHora)} nota="¿te alcanza? Tu trabajo vale" />
        </div>
        {r.faltan > 0 && (
          <Aviso>
            Faltan datos en {r.faltan} ingrediente{r.faltan > 1 ? "s" : ""}: completá el envase y su precio
            {r.mezcla ? ". Ojo: si usás unidades (u), el envase también tiene que estar en unidades" : ""}.
          </Aviso>
        )}
        {Number.isFinite(r.gan) && r.gan <= 0 && (
          <Aviso tipo="alerta" icono={TriangleAlert}>
            Con este precio no ganás: si no cubre tus costos, no es un precio, es una pérdida.
          </Aviso>
        )}
        {Number.isFinite(r.margen) && r.margen > 0 && c.mult < 2.5 && !r.manual && <Aviso>Tu multiplicador es menor a 2,5: revisá que la ganancia pague tus horas.</Aviso>}
      </Tarjeta>

      <Tarjeta>
        <h2 className={h2}>Guardar como ficha</h2>
        <p className={chicoSuave}>Las fichas se usan en tus pedidos para completar precio y costo solos.</p>
        <Campo etiqueta="Nombre del producto" htmlFor="c-ficha">
          <Entrada id="c-ficha" placeholder={placeholderFicha} value={nombreFicha} onChange={(e) => setNombreFicha(e.target.value)} />
        </Campo>
        <button type="button" className={boton()} onClick={guardarFicha}>
          <Check aria-hidden />
          Guardar ficha
        </button>
        <div className="mt-4">
          {fichas.length ? (
            fichas.map((f) => (
              <div key={f.id} className="mb-2 flex items-center gap-[.8rem] rounded-[14px] border border-linea bg-superficie px-[.85rem] py-[.7rem]">
                <div className="min-w-0 flex-1">
                  <b className="block text-[.98rem]">{f.nombre}</b>
                  <span className="text-[.84rem] text-suave">
                    Precio {plata(f.precio)} · costo {plata(f.costo)} · ganás {plata(f.precio - f.costo)}
                  </span>
                </div>
                <button type="button" className={botonIcono(true)} aria-label="Borrar ficha" onClick={() => setFichas(fichas.filter((x) => x.id !== f.id))}>
                  <Trash2 aria-hidden />
                </button>
              </div>
            ))
          ) : (
            <p className={chicoSuave + " m-0"}>Todavía no guardaste fichas.</p>
          )}
        </div>
      </Tarjeta>
    </>
  );
}
