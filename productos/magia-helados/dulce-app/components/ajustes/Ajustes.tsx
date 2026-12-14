"use client";
import { Download, Trash2, Upload } from "lucide-react";
import { useRouter } from "@dulce/lib/enlaces";
import { useRef, useState } from "react";
import { useDivisa } from "@dulce/hooks/useDinero";
import { hoyISO } from "@dulce/lib/formato";
import { buscarMoneda, MONEDAS } from "@dulce/lib/monedas";
import { descargar } from "@dulce/lib/navegador";
import { borrarTodo, exportarTodo, importarTodo, useStore } from "@dulce/lib/store";
import { Cabeza, Tarjeta } from "../ui/Basicos";
import { Campo, Entrada, Selector } from "../ui/Campos";
import { boton, chicoSuave, fila2, filaBotones, h2 } from "../ui/estilos";
import { BotonTema } from "../shell/BotonTema";
import { useToast } from "../shell/Toast";

/** Nombre, moneda, tema y copia de seguridad */
export function Ajustes() {
  const [nombre, setNombre] = useStore("nombre");
  const [moneda, setMoneda] = useStore("moneda");
  const [, setDivisa] = useStore("divisa");
  const divisa = useDivisa();
  const [confirmar, setConfirmar] = useState(false);
  const archivo = useRef<HTMLInputElement>(null);
  const toast = useToast();
  const router = useRouter();

  /** Al cambiar de moneda se pone su símbolo (después se puede editar a mano). */
  const elegirDivisa = (codigo: string) => {
    setDivisa(codigo);
    const m = buscarMoneda(codigo);
    if (m) setMoneda(m.simbolo);
  };

  const exportar = () => {
    const copia = { app: "Dulce app", fecha: new Date().toISOString(), datos: exportarTodo() };
    descargar(`dulce-app-copia-${hoyISO()}.json`, JSON.stringify(copia, null, 1), "application/json");
  };

  const importar = (f: File | undefined) => {
    if (!f) return;
    const lector = new FileReader();
    lector.onload = () => {
      try {
        const j = JSON.parse(String(lector.result));
        if (!j || typeof j.datos !== "object") throw new Error("sin datos");
        importarTodo(j.datos);
        toast("¡Copia restaurada!");
      } catch {
        toast("Ese archivo no es una copia de Dulce app.");
      }
    };
    lector.readAsText(f);
    if (archivo.current) archivo.current.value = "";
  };

  const borrar = () => {
    if (!confirmar) {
      setConfirmar(true);
      return;
    }
    setConfirmar(false);
    borrarTodo();
    toast("Listo, empezaste de cero.");
    router.push("/");
  };

  return (
    <>
      <Cabeza ceja="Ajustes" titulo="Tu app" />
      <Tarjeta>
        <div className={fila2}>
          <Campo etiqueta="Tu nombre" htmlFor="a-nom">
            <Entrada id="a-nom" value={nombre} maxLength={30} onChange={(e) => setNombre(e.target.value)} />
          </Campo>
          <Campo etiqueta="Moneda en la que trabajás" htmlFor="a-div" ayuda="Se usa en los precios y en la planilla de pedidos.">
            <Selector id="a-div" value={divisa.codigo} onChange={(e) => elegirDivisa(e.target.value)}>
              {MONEDAS.map((m) => (
                <option key={m.codigo} value={m.codigo}>
                  {m.nombre} ({m.codigo})
                </option>
              ))}
            </Selector>
          </Campo>
        </div>
        <div className={fila2}>
          <Campo etiqueta="Símbolo que se muestra" htmlFor="a-mon" ayuda="Se completa solo al elegir la moneda. Podés cambiarlo si preferís otro (ej: US$, $U).">
            <Entrada id="a-mon" value={moneda} maxLength={5} onChange={(e) => setMoneda(e.target.value)} />
          </Campo>
        </div>
        <div className="flex max-w-60">
          <BotonTema conTexto />
        </div>
      </Tarjeta>

      <Tarjeta>
        <h2 className={h2}>Tus datos</h2>
        <p className="text-suave">
          Todo lo que cargás (recetas hechas, notas, precios, pedidos, clientas) se guarda solo en este dispositivo y navegador. Hacé una copia de seguridad de vez en cuando o para pasarla a otro celular.
        </p>
        <div className={filaBotones}>
          <button type="button" className={boton()} onClick={exportar}>
            <Download aria-hidden />
            Descargar copia de seguridad
          </button>
          <button type="button" className={boton({ v: "sec" })} onClick={() => archivo.current?.click()}>
            <Upload aria-hidden />
            Restaurar copia
          </button>
          <input ref={archivo} type="file" accept="application/json,.json" hidden onChange={(e) => importar(e.target.files?.[0])} />
        </div>
      </Tarjeta>

      <Tarjeta>
        <h2 className={h2}>Empezar de cero</h2>
        <p className="text-suave">Borra todo lo guardado en este dispositivo. No se puede deshacer.</p>
        <button type="button" className={boton({ v: "peligro" })} onClick={borrar}>
          <Trash2 aria-hidden />
          {confirmar ? "¿Seguro? Tocá de nuevo para borrar todo" : "Borrar todos mis datos"}
        </button>
      </Tarjeta>

      <p className={chicoSuave}>
        Dulce app · basada en “La magia de los helados” de Emprende Dulce · @somosemprendedulce. Los tiempos, rendimientos y cálculos son orientativos y no reemplazan el asesoramiento profesional sanitario, contable o legal.
      </p>
    </>
  );
}
