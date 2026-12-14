import { asset, pagina } from '@/lib/rutas';
import { INSTAGRAM_URL } from '@/lib/site';
import Cono from '@/productos/magia-helados/landing/Cono';
import { COMPRA, MODULOS_TEXTO, NOTA_COMPRA, PRECIO, PRECIO_ANTES, PREGUNTAS, WHATSAPP_URL } from '@/productos/magia-helados/datos';
import { indiceCapitulos } from '@dulce/data/capitulos';
import { MODULOS } from '@dulce/data/constantes';
import { RECETAS } from '@dulce/data/recetas';

/* El contenido sale de los mismos datos que usa la Dulce app: si cambia una receta o un capítulo, la landing se actualiza sola. */
const modulos = Object.entries(MODULOS).map(([m, nombre]) => {
  const recetas = RECETAS.filter((r) => Number(r.m) === Number(m));
  return { m: Number(m), nombre, cantidad: recetas.length, ejemplos: recetas.slice(0, 6).map((r) => r.t) };
});
const capitulos = indiceCapitulos();

const APP = [
  { t: 'Costo y precio de venta', d: 'Cargás lo que pagás por cada ingrediente y te dice cuánto te cuesta cada vasito y a cuánto venderlo.' },
  { t: '¿Cuántos necesito vender?', d: 'Tu punto de equilibrio: cuántas unidades al mes cubren tus gastos fijos.' },
  { t: 'Porciones y tandas', d: 'Agrandá o achicá cualquier receta según cuánto querés producir.' },
  { t: 'Promociones y combos', d: 'Armá 2x1, combos y descuentos sabiendo cuánto ganás en cada uno.' },
  { t: 'Recetario con filtros', d: 'Las 60 recetas con favoritas, las que ya hiciste y filtros sin lácteos, sin gluten o sin huevo.' },
  { t: 'Pedidos y clientas', d: 'Anotá pedidos, avisá por WhatsApp con un toque y mirá el resumen de lo que vendiste.' },
];

function Comprar({ claro = false }: { claro?: boolean }) {
  return (
    <a className={'btn' + (claro ? ' btn-claro' : '')} href={COMPRA.href} target="_blank" rel="noopener">
      {COMPRA.texto}
    </a>
  );
}

export default function LandingHelados() {
  return (
    <>
      <header className="barra">
        <a className="marca" href={pagina('inicio')}>Emprende Dulce</a>
        <a className="barra-link" href={pagina('dulceApp')}>Ya lo tengo: abrir la app</a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-texto">
            <p className="ceja">Ebook + app · Recetario de helados artesanales</p>
            <h1>La magia de los helados</h1>
            <p className="bajada">
              {RECETAS.length} recetas para hacer helados de heladería en tu casa, con o sin máquina, y todo lo que necesitás para
              empezar a venderlos.
            </p>
            <div className="acciones">
              <Comprar />
              <a className="btn btn-linea" href="#incluye">Ver qué incluye</a>
            </div>
            <ul className="datos" aria-label="En números">
              <li><b>{RECETAS.length}</b> recetas</li>
              <li><b>{modulos.length}</b> módulos</li>
              <li><b>{capitulos.length}</b> capítulos</li>
              <li><b>1</b> app</li>
            </ul>
          </div>
          <div className="hero-arte" aria-hidden="true">
            <span className="bocha b1" />
            <span className="bocha b2" />
            <span className="bocha b3" />
            <Cono className="cono" />
          </div>
        </section>

        <section className="seccion" id="incluye">
          <p className="ceja">El recetario</p>
          <h2>{RECETAS.length} recetas en {modulos.length} módulos</h2>
          <p className="intro">Cada receta trae ingredientes con medidas caseras, paso a paso, tiempos, rendimiento, dificultad, alérgenos, cómo conservarla y una idea para venderla.</p>
          <div className="modulos">
            {modulos.map((m) => (
              <article key={m.m} className={'modulo m' + m.m}>
                <p className="modulo-num">Módulo {m.m} · {m.cantidad} recetas</p>
                <h3>{m.nombre}</h3>
                <p>{MODULOS_TEXTO[m.m]}</p>
                <ul className="sabores">
                  {m.ejemplos.map((t) => <li key={t}>{t}</li>)}
                  <li className="mas">y más</li>
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="seccion seccion-suave">
          <p className="ceja">Lo que vas a aprender</p>
          <h2>Mucho más que recetas</h2>
          <p className="intro">La técnica para que te salgan cremosos y todo lo que hay que saber para venderlos con tranquilidad.</p>
          <ol className="capitulos">
            {capitulos.map((c, i) => (
              <li key={c.id}>
                <span className="cap-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{c.titulo}</h3>
                  <p>{c.bajada}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="seccion app" id="app">
          <div className="app-texto">
            <p className="ceja">Incluido con el ebook</p>
            <h2>La Dulce app</h2>
            <p className="intro">
              Tu cocina y tu emprendimiento en el celular. Abre en el navegador, sin instalar nada, y guarda todo en tu propio
              dispositivo.
            </p>
            <ul className="funciones">
              {APP.map((f) => (
                <li key={f.t}>
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                </li>
              ))}
            </ul>
            <p className="app-mas">Además: los {capitulos.length} capítulos con ejercicios interactivos, temporizadores para el método sin máquina, conversor de medidas y modo noche.</p>
          </div>
          <figure className="telefono">
            <img src={asset('/magia-helados/media/dulce-app-calculadora.webp')} alt="Resultado de la calculadora de la Dulce app: costo por unidad, precio de venta y ganancia, con los precios de ejemplo del libro" width={390} height={844} loading="lazy" />
          </figure>
        </section>

        <section className="seccion seccion-suave">
          <p className="ceja">Una buena idea para emprender</p>
          <h2>Por qué helados</h2>
          <div className="razones">
            <div><h3>Se vende todo el año</h3><p>En verano es protagonista y en invierno se transforma en postre: tortas heladas, semifríos y copas.</p></div>
            <div><h3>Arrancás con poco</h3><p>Con lo que ya tenés en tu cocina y un freezer podés hacer la mitad del libro.</p></div>
            <div><h3>Buen margen, con números claros</h3><p>Cuando calculás bien tus costos. La app hace la cuenta con vos.</p></div>
            <div><h3>Fácil de hacer tuyo</h3><p>Sabores propios, packaging con tu marca y combos para fechas especiales.</p></div>
          </div>
        </section>

        <section className="seccion oferta" id="comprar">
          <div className="oferta-caja">
            <Cono className="oferta-cono" />
            <h2>Empezá hoy con tu primera tanda</h2>
            <ul className="incluye">
              <li>Ebook <b>La magia de los helados</b> con {RECETAS.length} recetas</li>
              <li>{capitulos.length} capítulos de técnica, higiene, costos y ventas</li>
              <li>La <b>Dulce app</b> para calcular, organizar y aprender</li>
            </ul>
            {PRECIO && (
              <p className="precio">
                {PRECIO_ANTES && <s>{PRECIO_ANTES}</s>} <b>{PRECIO}</b>
              </p>
            )}
            <Comprar claro />
            <p className="nota">{NOTA_COMPRA}</p>
          </div>
        </section>

        <section className="seccion">
          <p className="ceja">Preguntas frecuentes</p>
          <h2>Antes de empezar</h2>
          <div className="faq">
            {PREGUNTAS.map((q) => (
              <details key={q.p}>
                <summary>{q.p}</summary>
                <p>{q.r}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="pie">
        <p className="marca">Emprende Dulce</p>
        <p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener">Instagram @somosemprendedulce</a> ·{' '}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp</a> ·{' '}
          <a href={pagina('dulceApp')}>Dulce app</a>
        </p>
        <p className="chico">© {new Date().getFullYear()} Emprende Dulce. Todos los derechos reservados.</p>
      </footer>
    </>
  );
}
