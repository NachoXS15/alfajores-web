"use client";
/*
 * La Magia de los Helados · comportamiento de la landing (es el script original de la página).
 * 1) Aviso si falta un link  2) Animaciones de entrada  3) Botón de compra fijo en celular
 * 4) Preguntas frecuentes  5) Popups de venta  6) Video del hero
 */
import { useEffect } from "react";

/* ✏️ POPUPS DE VENTA: EDITÁ LOS MENSAJES ACÁ.
   Cada aviso muestra: nombre · ciudad, su frase (si tiene) y "Compró La Magia de los Helados".
   Para sumar una venta real, agregá una línea así (con la frase o sin ella):
     { nombre: "Julio", ciudad: "Córdoba" },
     { nombre: "Laura", ciudad: "Rosario", frase: "Ya hice mi primera tanda para vender." },
   Usá solo compras reales: nombres, ciudades u horarios inventados engañan a tus clientas
   y en muchos países están prohibidos por las leyes de defensa del consumidor. */
const POPUPS: { nombre?: string; ciudad?: string; frase?: string }[] = [
  { nombre: "Elizabeth", ciudad: "Perú", frase: "Siempre quise tener un emprendimiento desde casa, pero no sabía por dónde empezar." },
  { nombre: "Carolina", ciudad: "Neuquén", frase: "Me gustó muchísimo la variedad de recetas y lo claras que son las explicaciones." },
  { nombre: "Karen", ciudad: "Colombia", frase: "Lo que más me gustó es que no se trata solamente de aprender recetas." },
  { nombre: "Elizabeth", ciudad: "Perú", frase: "Me encantó que esté todo explicado paso a paso." },
  { nombre: "Carolina", ciudad: "Neuquén", frase: "No necesitás ser un experto para animarte a preparar tus propios helados." },
  { nombre: "Karen", ciudad: "Colombia", frase: "El bonus de recetas sin gluten me pareció un excelente complemento." },
];
const TEXTO_COMPRA = "Compró La Magia de los Helados";

const ICONO_CONO =
  '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 21.2c-.6-5.9 3.6-10.6 8.4-10.7 5-.1 8.9 4.6 8.1 10.6"/><path d="M14.4 21.6c3.2 1.4 6.4 1.8 9.6 1.7 3.4-.1 6.6-.7 9.8-1.9"/><path d="M15.6 24.6l7.7 16.6c.3.7 1.2.7 1.5 0l7.8-16.9"/></svg>';
const ICONO_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

type ElPopup = HTMLDivElement & { _t?: number };

export default function Interacciones() {
  useEffect(() => {
    const ctrl = new AbortController();
    const signal = ctrl.signal;
    const observadores: IntersectionObserver[] = [];
    const timers = new Set<number>();
    const espera = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
      return id;
    };
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- 1) Aviso si un botón todavía no tiene link ---------- */
    let avisoEl: HTMLDivElement | null = null;
    let avisoT = 0;
    const aviso = (txt: string) => {
      if (!avisoEl) {
        avisoEl = document.createElement("div");
        avisoEl.className = "aviso";
        avisoEl.setAttribute("role", "status");
        document.body.appendChild(avisoEl);
      }
      const el = avisoEl;
      el.textContent = txt;
      requestAnimationFrame(() => el.classList.add("ver"));
      clearTimeout(avisoT);
      avisoT = espera(() => el.classList.remove("ver"), 4200);
    };
    document.addEventListener(
      "click",
      (e) => {
        const a = (e.target as Element | null)?.closest?.("[data-pago],[data-whatsapp]");
        if (!a) return;
        const h = (a.getAttribute("href") || "").trim();
        if (!h || h === "#") {
          e.preventDefault();
          aviso(
            a.hasAttribute("data-pago")
              ? "Todavía no hay link de pago (se carga en productos/magia-helados/datos.ts)."
              : "Todavía no hay link de WhatsApp (se carga en productos/magia-helados/datos.ts).",
          );
        }
      },
      { signal },
    );

    /* ---------- 2) Animaciones de entrada suaves ---------- */
    const revelar = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reduce) {
      const io = new IntersectionObserver(
        (entradas) => {
          entradas.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("visto");
              io.unobserve(en.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      revelar.forEach((el) => io.observe(el));
      observadores.push(io);
    } else {
      revelar.forEach((el) => el.classList.add("visto"));
    }

    /* ---------- 3) Botón de compra fijo en celular (después del hero) ---------- */
    const hero = document.querySelector(".hero");
    const cierreSec = document.getElementById("cierre");
    const barra = document.getElementById("barra-movil");
    if (hero && barra && "IntersectionObserver" in window) {
      const btnBarra = barra.querySelector("a");
      let pasoHero = false;
      let enCierre = false;
      const actualizar = () => {
        const ver = pasoHero && !enCierre; // se esconde en el cierre final, que ya tiene su botón
        barra.classList.toggle("mostrar", ver);
        document.body.classList.toggle("con-barra", ver);
        barra.setAttribute("aria-hidden", ver ? "false" : "true");
        if (btnBarra) btnBarra.tabIndex = ver ? 0 : -1;
      };
      const ioHero = new IntersectionObserver(
        ([en]) => {
          pasoHero = !en.isIntersecting && en.boundingClientRect.top < 0;
          actualizar();
        },
        { threshold: 0 },
      );
      ioHero.observe(hero);
      observadores.push(ioHero);
      if (cierreSec) {
        const ioCierre = new IntersectionObserver(
          ([en]) => {
            enCierre = en.isIntersecting || en.boundingClientRect.top < 0;
            actualizar();
          },
          { threshold: 0, rootMargin: "0px 0px -20% 0px" },
        );
        ioCierre.observe(cierreSec);
        observadores.push(ioCierre);
      }
    }

    /* ---------- 4) Preguntas frecuentes (acordeón: se abre una, se cierran las demás) ---------- */
    const items = document.querySelectorAll(".faq-item");
    items.forEach((it) => {
      const btn = it.querySelector("button");
      btn?.addEventListener(
        "click",
        () => {
          const estabaAbierto = it.classList.contains("abierto");
          items.forEach((o) => {
            o.classList.remove("abierto");
            o.querySelector("button")?.setAttribute("aria-expanded", "false");
          });
          if (!estabaAbierto) {
            it.classList.add("abierto");
            btn.setAttribute("aria-expanded", "true");
          }
        },
        { signal },
      );
    });

    /* ---------- 6) Video del hero ----------
       Arranca solo. Esto lo asegura: lo vuelve a intentar al cargar, al aparecer en pantalla,
       al volver a la pestaña y con el primer toque o tecla. Si el celular no deja que arranque
       solo (iPhone en ahorro de batería), muestra un botón de play. */
    const video = document.getElementById("video-hero") as HTMLVideoElement | null;
    const botonPlay = document.getElementById("video-play") as HTMLButtonElement | null;
    if (video) {
      let visible = true;
      let reintento = false;
      video.muted = true;
      video.defaultMuted = true;
      const mostrarBoton = (si: boolean) => {
        if (botonPlay) botonPlay.hidden = !si;
      };
      const reproducir = () => {
        if (!visible || !video.paused) return;
        const p = video.play();
        if (p && p.catch) p.catch(() => { if (video.paused) mostrarBoton(true); });
      };
      const recargar = () => {
        if (reintento) return mostrarBoton(true);
        reintento = true;
        video.load();
        reproducir();
      };
      video.querySelector("source")?.addEventListener("error", recargar, { signal });
      video.addEventListener("error", recargar, { signal });
      ["loadeddata", "canplay"].forEach((ev) => video.addEventListener(ev, reproducir, { signal }));
      video.addEventListener("playing", () => { if (!video.paused) mostrarBoton(false); }, { signal });
      video.addEventListener(
        "pause",
        () => espera(() => { if (video.paused && !document.hidden) reproducir(); }, 250),
        { signal },
      );
      botonPlay?.addEventListener(
        "click",
        () => {
          visible = true;
          const p = video.play();
          if (p && p.catch) p.catch(() => {});
        },
        { signal },
      );
      ["pointerdown", "touchstart", "touchend", "click", "keydown", "scroll"].forEach((ev) =>
        window.addEventListener(ev, reproducir, { passive: true, signal }),
      );
      document.addEventListener("visibilitychange", () => { if (!document.hidden) reproducir(); }, { signal });
      window.addEventListener("pageshow", reproducir, { signal });
      if ("IntersectionObserver" in window) {
        const ioVideo = new IntersectionObserver(
          ([en]) => {
            visible = en.isIntersecting;
            if (visible) reproducir();
            else video.pause();
          },
          { threshold: 0.2 },
        );
        ioVideo.observe(video);
        observadores.push(ioVideo);
      }
      reproducir();
    }

    /* ---------- 5) Popups de venta ---------- */
    const zona = document.getElementById("popups");
    let bolsa: number[] = [];
    let ultimo = -1;
    let tSiguiente = 0;
    const mezclar = (arr: number[]) => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };
    const siguienteIndice = () => {
      if (!bolsa.length) {
        bolsa = mezclar(POPUPS.map((_, i) => i));
        if (bolsa[0] === ultimo && bolsa.length > 1) bolsa.push(bolsa.shift()!); // nunca el mismo seguido
      }
      return bolsa.shift()!;
    };
    const crear = (d: (typeof POPUPS)[number]) => {
      const el = document.createElement("div") as ElPopup;
      el.className = "popup";
      const ini = document.createElement("span");
      ini.setAttribute("aria-hidden", "true");
      ini.className = "pop-ini";
      if (d.nombre) ini.textContent = d.nombre.trim().charAt(0).toUpperCase();
      else ini.innerHTML = ICONO_CONO;
      const cuerpo = document.createElement("div");
      cuerpo.className = "pop-cuerpo";
      const tit = document.createElement("p");
      tit.className = "pop-tit";
      tit.textContent = (d.nombre || "Alguien") + (d.ciudad ? " · " + d.ciudad : "");
      cuerpo.append(tit);
      if (d.frase) {
        const frase = document.createElement("p");
        frase.className = "pop-frase";
        frase.textContent = "“" + d.frase + "”";
        cuerpo.append(frase);
      }
      const pie = document.createElement("p");
      pie.className = "pop-pie pop-compra";
      pie.textContent = TEXTO_COMPRA;
      cuerpo.append(pie);
      const x = document.createElement("button");
      x.type = "button";
      x.className = "pop-x";
      x.setAttribute("aria-label", "Cerrar aviso");
      x.innerHTML = ICONO_X;
      el.append(ini, cuerpo, x);
      return { el, x };
    };
    const cerrar = (el: ElPopup) => {
      if (!el || el.dataset.saliendo) return;
      el.dataset.saliendo = "1";
      clearTimeout(el._t);
      el.classList.remove("entra");
      espera(() => el.remove(), reduce ? 0 : 600);
    };
    const programar = () => {
      clearTimeout(tSiguiente);
      tSiguiente = espera(mostrar, 12000 + Math.random() * 8000); // el próximo, entre 12 y 20 segundos
    };
    function mostrar() {
      programar();
      if (!zona || document.hidden) return;
      zona.querySelectorAll<ElPopup>(".popup").forEach(cerrar);
      const i = siguienteIndice();
      ultimo = i;
      const { el, x } = crear(POPUPS[i]);
      zona.appendChild(el);
      void el.offsetWidth;
      el.classList.add("entra");
      el._t = espera(() => cerrar(el), 6000); // se cierra solo a los 6 segundos
      x.addEventListener("click", () => cerrar(el));
    }
    if (zona && POPUPS.length) espera(mostrar, 8000 + Math.random() * 2000); // nunca antes de los 8 segundos

    return () => {
      ctrl.abort();
      observadores.forEach((o) => o.disconnect());
      timers.forEach((t) => clearTimeout(t));
      avisoEl?.remove();
      zona?.replaceChildren();
    };
  }, []);

  return null;
}
