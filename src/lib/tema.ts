import type { Negocio } from '@config/tipos';
import { fuentesDe } from './fuentes';

const ESQUINAS = { recto: '0px', suave: '10px', redondo: '22px' } as const;

/** Convierte la configuración de marca en variables CSS que lee globals.css (@theme). */
export function temaDe(n: Negocio) {
  const c = n.tema.colores;
  const f = fuentesDe(n.tema.fuentes.titulos, n.tema.fuentes.texto);
  avisarContraste(n);
  return {
    className: f.className,
    acentoCursiva: f.acentoCursiva,
    style: {
      '--c-fondo': c.fondo,
      '--c-superficie': c.superficie,
      '--c-texto': c.texto,
      '--c-acento': c.acento,
      '--c-sobre-acento': c.sobreAcento,
      '--c-radio': ESQUINAS[n.tema.esquinas],
      '--c-mayus': n.tema.titulosMayusculas ? 'uppercase' : 'none',
      ...f.vars,
    } as React.CSSProperties,
  };
}

/* ───────── Contraste WCAG: avisa en consola (dev/build) si cambias colores y algo no se lee ───────── */

function lum(hex: string) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contraste(a: string, b: string) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

let avisado = false;
function avisarContraste(n: Negocio) {
  if (avisado || process.env.NODE_ENV === 'test') return;
  avisado = true;
  const c = n.tema.colores;
  const pares: [string, string, string, number][] = [
    ['texto sobre fondo', c.texto, c.fondo, 4.5],
    ['texto sobre superficie', c.texto, c.superficie, 4.5],
    ['sobreAcento sobre acento (botones)', c.sobreAcento, c.acento, 4.5],
    ['acento sobre fondo (precios, detalles)', c.acento, c.fondo, 3],
  ];
  for (const [nombre, a, b, min] of pares) {
    const r = contraste(a, b);
    if (r < min) console.warn(`⚠ Contraste bajo en ${nombre}: ${r.toFixed(2)}:1 (mínimo ${min}:1). Revisa tema.colores en config/negocio.ts`);
  }
}
