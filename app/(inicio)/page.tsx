import { PRODUCTOS } from '@/lib/productos';
import { asset, pagina } from '@/lib/rutas';
import { INSTAGRAM_URL, MARCA } from '@/lib/site';
import Cono from '@/productos/magia-helados/landing/Cono';

export default function Inicio() {
  return (
    <>
      <header className="cabecera">
        <p className="ceja">Recetas · Cursos · Herramientas</p>
        <h1>{MARCA}</h1>
        <p className="bajada">Todo lo que necesitás para hacer cosas ricas en tu casa y convertirlas en tu propio emprendimiento.</p>
      </header>

      <main className="productos">
        {PRODUCTOS.map((p) => (
          <article key={p.ruta} className="producto" style={{ '--color': p.color } as React.CSSProperties}>
            <a className="producto-img" href={pagina(p.ruta)} tabIndex={-1} aria-hidden="true">
              {p.imagen ? <img src={asset(p.imagen)} alt="" width={800} height={600} /> : <span className="producto-arte"><Cono /></span>}
            </a>
            <div className="producto-cuerpo">
              <p className="tipo">{p.tipo}</p>
              <h2><a href={pagina(p.ruta)}>{p.nombre}</a></h2>
              <p>{p.descripcion}</p>
              <a className="btn" href={pagina(p.ruta)}>Conocer más</a>
              {p.bonos.length > 0 && (
                <p className="bonos">
                  ¿Ya lo compraste?{' '}
                  {p.bonos.map((b, i) => (
                    <span key={b.ruta}>
                      {i > 0 && ' · '}
                      <a href={pagina(b.ruta)}>{b.nombre}</a>
                    </span>
                  ))}
                </p>
              )}
            </div>
          </article>
        ))}
      </main>

      <footer className="pie">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener">Instagram @somosemprendedulce</a>
        <p>© {new Date().getFullYear()} {MARCA}. Todos los derechos reservados.</p>
      </footer>
    </>
  );
}
