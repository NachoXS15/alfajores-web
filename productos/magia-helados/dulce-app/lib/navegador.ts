/* Utilidades del navegador: WhatsApp, descargas, portapapeles y sonido */

/** Link de WhatsApp. Sin número, abre WhatsApp para elegir el contacto. */
export function linkWhatsApp(tel: string | undefined, texto: string): string {
  const d = String(tel || "").replace(/\D/g, "");
  return "https://wa.me/" + d + "?text=" + encodeURIComponent(texto || "");
}

export function descargar(nombre: string, contenido: string, tipo: string): void {
  const blob = new Blob([contenido], { type: tipo });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/** Copia texto al portapapeles (con plan B para navegadores viejos). */
export async function copiarTexto(texto: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
      return true;
    }
  } catch {
    /* sigue con el plan B */
  }
  const area = document.createElement("textarea");
  area.value = texto;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}

/* ---------- Sonido del temporizador ---------- */
type Ventana = Window & { webkitAudioContext?: typeof AudioContext };
let audio: AudioContext | null = null;

/** Se llama al iniciar un temporizador (con un toque) para que iOS permita sonar después. */
export function prepararSonido(): void {
  try {
    const Ctx = window.AudioContext || (window as Ventana).webkitAudioContext;
    if (!Ctx) return;
    audio = audio || new Ctx();
    void audio.resume?.();
  } catch {
    /* sin sonido */
  }
}

export function sonarAlarma(): void {
  try {
    prepararSonido();
    if (!audio) return;
    const ctx = audio;
    [0, 0.35, 0.7].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.3);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.32);
    });
  } catch {
    /* sin sonido */
  }
  if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 600]);
}
