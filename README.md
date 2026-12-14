# Emprende Dulce · sitio Next.js

Todos los productos de Emprende Dulce en un solo proyecto (pensado para `emprende-dulce.com.ar`).
Cada producto tiene su landing en `/<producto>/` y sus bonos o apps en subrutas.

| Ruta | Qué es |
| --- | --- |
| `/` | Portada de Emprende Dulce con todos los productos |
| `/alfajores/` | Landing del curso **Alfajores Irresistibles** |
| `/alfajores/emprendimiento/` | Bono: Mi Emprendimiento Dulce (costos, precios, pedidos, ventas) |
| `/alfajores/catalogo/` | Bono: Mi Catálogo Dulce (catálogos con fotos y precios) |
| `/magia-helados/` | Landing del ebook **La magia de los helados** |
| `/magia-helados/dulce-app/` | La Dulce app (calculadora, 60 recetas, pedidos, capítulos) y todas sus pantallas |

## Usarlo en tu máquina

Necesitás [Node.js](https://nodejs.org) 20.9 o superior (se recomienda la versión LTS).

```bash
npm install
npm run dev
```

Abrí http://localhost:3000. Los cambios se ven al guardar.

## Generar el sitio para publicar

```bash
npm run build
```

Se crea la carpeta `out/`: es un sitio estático (HTML, CSS, JS e imágenes). No necesita Node ni servidor en el hosting.
Para probarlo antes de subirlo: `npm start` y abrí la dirección que muestra.

## Desplegarlo

**Vercel / Netlify:** conectá el repositorio. Comando de build `npm run build`, carpeta a publicar `out`
(Vercel detecta Next.js solo). Después, en el panel del hosting, agregá el dominio `emprende-dulce.com.ar`.

**Hosting tradicional (cPanel, Hostinger, DonWeb, FTP):** subí el contenido de `out/` (no la carpeta en sí) a `public_html`.

**Si el sitio va en una subcarpeta** (por ejemplo `https://midominio.com/tienda`):
`BASE_PATH=/tienda npm run build` (en PowerShell: `$env:BASE_PATH="/tienda"; npm run build`).

## Cómo está organizado

```
app/                         Rutas (cada carpeta es una dirección del sitio)
├── (inicio)/                /                        portada
├── alfajores/
│   ├── (landing)/           /alfajores/              landing del curso
│   └── (bonos)/             /alfajores/emprendimiento/ y /alfajores/catalogo/
└── magia-helados/
    ├── (landing)/           /magia-helados/          landing del ebook
    └── dulce-app/           /magia-helados/dulce-app/…  la app
productos/                   Código y textos de cada producto
├── alfajores/               componentes de la landing, landing-data.ts, links.ts
└── magia-helados/
    ├── datos.ts             link de pago y WhatsApp de la landing
    ├── landing/             pagina.html (textos de la landing) e Interacciones.tsx (popups, video, acordeón)
    └── dulce-app/           código de la Dulce app (components, data, hooks, lib, estilos, tipografías)
public/
├── alfajores/               media/ (imágenes) y apps/ (las dos herramientas estáticas)
└── magia-helados/media/     imágenes de la landing del ebook
lib/
├── rutas.ts                 todas las rutas del sitio
├── productos.ts             productos que muestra la portada
└── site.ts                  marca, dominio, Instagram y Microsoft Clarity
```

Las carpetas entre paréntesis, como `(landing)`, no aparecen en la dirección: sirven para que cada página tenga su propio diseño.

## Dónde editar

- **Alfajores:** link de Hotmart y WhatsApp en `productos/alfajores/links.ts`; testimonios, módulos y bonus en
  `productos/alfajores/landing-data.ts`; estructura y estilos en `app/alfajores/(landing)/`.
- **La magia de los helados:**
  - Link de pago y WhatsApp: `productos/magia-helados/datos.ts`. Mientras no haya link de pago, los botones de compra abren WhatsApp.
  - Textos, precios y preguntas: `productos/magia-helados/landing/pagina.html` (es el HTML de la página, con comentarios ✏️ de dónde cambiar cada cosa).
  - Estilos y colores: `app/magia-helados/(landing)/landing.css`.
  - Popups de venta, video y acordeón: `productos/magia-helados/landing/Interacciones.tsx`.
  - Fotos y video: `public/magia-helados/media/` (reemplazalos conservando el nombre).
- **Dulce app:** ver la sección "Cambios habituales" más abajo.
- **Portada:** la lista de productos está en `lib/productos.ts`.

## Sumar un producto nuevo

1. Creá `app/<producto>/(landing)/` con `layout.tsx`, `page.tsx` y su CSS.
2. Si tiene bonos o apps, cada una va en `app/<producto>/<bono>/`.
3. Agregá las rutas en `lib/rutas.ts` y el producto en `lib/productos.ts` para que aparezca en la portada.

## Dulce app: cambios habituales

- La app usa **Tailwind CSS v4** (solo dentro de la app; las demás páginas tienen su propio CSS) y los íconos de **Lucide**.
- Dentro del código de la app las rutas se escriben cortas (`"/recetas/5"`, `"/calculadora"`).
  `productos/magia-helados/dulce-app/lib/enlaces.tsx` les agrega `/magia-helados/dulce-app` solo.
  Para enlaces internos usá `Link`, `useRouter` y `usePathname` de ese archivo, no los de `next/link` o `next/navigation`.
- **Colores:** bloque `@theme` de `productos/magia-helados/dulce-app/globals.css`. El modo noche está en el mismo archivo.
- **Botones, chips, tarjetas y campos:** `productos/magia-helados/dulce-app/components/ui/estilos.ts`.
- **Textos de los capítulos:** `data/capitulos.ts`. **Recetas:** `data/recetas.json`. **Precios de ejemplo, medidas y alérgenos:** `data/constantes.ts`.
- Las tipografías (Cormorant Garamond y Jost) están en `productos/magia-helados/dulce-app/fuentes/`: el sitio compila sin depender de Google Fonts.

## Notas

- Todas las herramientas guardan los datos en el navegador de cada persona (localStorage). No hay base de datos ni cuentas.
  Cada una usa sus propias claves (`med_…`, `mcd_…`, `dulce_…`), así que no se pisan aunque compartan dominio.
- Las páginas de bonos y apps son públicas. Si son solo para quienes compran, conviene protegerlas desde el hosting.
- Los textos de ejemplo de la landing de alfajores (alumnos, testimonios, precios tachados) están marcados con comentarios.
