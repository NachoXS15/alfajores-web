// Exportación estática: `npm run build` genera la carpeta /out, lista para subir a cualquier hosting.
//
// Variable opcional (solo al compilar):
//   BASE_PATH=/tienda   si el sitio va a vivir en una subcarpeta (https://midominio.com/tienda)
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  images: { unoptimized: true },
  // /alfajores/ => out/alfajores/index.html (funciona en cualquier hosting sin reglas extra)
  trailingSlash: true,
  ...(base ? { basePath: base } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: base },
};

export default nextConfig;
