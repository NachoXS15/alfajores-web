/** Ilustración del cucurucho (SVG propio, colores de la marca) */
export default function Cono({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 320" role="img" aria-label="Cucurucho con tres bochas de helado">
      <defs>
        <pattern id="cono-tejido" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="18" height="18" fill="#d9a46a" />
          <path d="M0 0v18M0 0h18" stroke="#b9834d" strokeWidth="3" />
        </pattern>
      </defs>
      <path d="M58 168h124L126 312a7 7 0 0 1-12 0z" fill="url(#cono-tejido)" />
      <circle cx="120" cy="92" r="54" fill="#e58fa5" />
      <circle cx="78" cy="138" r="42" fill="#f3d9c6" />
      <circle cx="162" cy="138" r="42" fill="#d9a7b4" />
      <path d="M44 156c10 10 22 2 30 10s4 22 14 24 12-12 22-10 8 18 20 18 10-16 20-18 14 10 22 4 0-18 14-26" fill="none" stroke="#faf7f6" strokeWidth="6" strokeLinecap="round" opacity=".55" />
      <g strokeLinecap="round" strokeWidth="5">
        <path d="M98 70l8-4" stroke="#8c2f47" />
        <path d="M132 64l6 6" stroke="#f3d9c6" />
        <path d="M118 104l9 2" stroke="#faf7f6" />
        <path d="M70 128l6 6" stroke="#e58fa5" />
        <path d="M156 124l8-3" stroke="#8c2f47" />
        <path d="M146 80l7-5" stroke="#faf7f6" />
      </g>
      <circle cx="120" cy="34" r="11" fill="#8c2f47" />
      <path d="M120 23c2-10 10-14 16-14" fill="none" stroke="#5e8a4f" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
