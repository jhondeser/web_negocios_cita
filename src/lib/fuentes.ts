import localFont from 'next/font/local';
import type { FuenteTexto, FuenteTitulos } from '@config/tipos';

/**
 * Registro de tipografías. Están instaladas como paquetes npm (@fontsource) y next/font las
 * auto-aloja: no hay petición a Google, el build no necesita red y no hay cookies de terceros.
 *
 * Todas declaran su @font-face (unos bytes de CSS), pero el navegador SOLO descarga la que se usa.
 * preload: false porque no podemos saber en el build cuál se usará; display: swap evita texto invisible.
 * Para añadir una fuente: npm i @fontsource-variable/<nombre> y una entrada aquí y en tipos.ts.
 */

const inter = localFont({
  src: [
    { path: '../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', style: 'normal', weight: '100 900' },
  ],
  variable: '--f-inter',
  display: 'swap',
  preload: false,
});
const dmSans = localFont({
  src: [{ path: '../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2', style: 'normal', weight: '100 1000' }],
  variable: '--f-dmsans',
  display: 'swap',
  preload: false,
});
const manrope = localFont({
  src: [{ path: '../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2', style: 'normal', weight: '200 800' }],
  variable: '--f-manrope',
  display: 'swap',
  preload: false,
});
const instrument = localFont({
  src: [
    { path: '../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2', style: 'normal', weight: '400' },
    { path: '../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2', style: 'italic', weight: '400' },
  ],
  variable: '--f-instrument',
  display: 'swap',
  preload: false,
});
const bebas = localFont({
  src: [{ path: '../../node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2', style: 'normal', weight: '400' }],
  variable: '--f-bebas',
  display: 'swap',
  preload: false,
});
const oswald = localFont({
  src: [{ path: '../../node_modules/@fontsource-variable/oswald/files/oswald-latin-wght-normal.woff2', style: 'normal', weight: '200 700' }],
  variable: '--f-oswald',
  display: 'swap',
  preload: false,
});
const playfair = localFont({
  src: [
    { path: '../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2', style: 'normal', weight: '400 900' },
    { path: '../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2', style: 'italic', weight: '400 900' },
  ],
  variable: '--f-playfair',
  display: 'swap',
  preload: false,
});
const fraunces = localFont({
  src: [
    { path: '../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2', style: 'normal', weight: '100 900' },
    { path: '../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2', style: 'italic', weight: '100 900' },
  ],
  variable: '--f-fraunces',
  display: 'swap',
  preload: false,
});

type Def = { clase: string; varName: string; serif: boolean; peso: number };

const TITULOS: Record<FuenteTitulos, Def> = {
  'instrument-serif': { clase: instrument.variable, varName: '--f-instrument', serif: true, peso: 400 },
  'bebas-neue': { clase: bebas.variable, varName: '--f-bebas', serif: false, peso: 400 },
  oswald: { clase: oswald.variable, varName: '--f-oswald', serif: false, peso: 500 },
  playfair: { clase: playfair.variable, varName: '--f-playfair', serif: true, peso: 500 },
  fraunces: { clase: fraunces.variable, varName: '--f-fraunces', serif: true, peso: 400 },
  inter: { clase: inter.variable, varName: '--f-inter', serif: false, peso: 300 },
};
const TEXTO: Record<FuenteTexto, Def> = {
  inter: { clase: inter.variable, varName: '--f-inter', serif: false, peso: 400 },
  'dm-sans': { clase: dmSans.variable, varName: '--f-dmsans', serif: false, peso: 400 },
  manrope: { clase: manrope.variable, varName: '--f-manrope', serif: false, peso: 400 },
};

/** Clases para <html> y variables CSS --font-titulos / --font-texto de la marca. */
export function fuentesDe(titulos: FuenteTitulos, texto: FuenteTexto) {
  const t = TITULOS[titulos];
  const x = TEXTO[texto];
  return {
    className: `${t.clase} ${x.clase}`,
    vars: {
      '--c-font-titulos': `var(${t.varName})`,
      '--c-font-texto': `var(${x.varName})`,
      '--c-peso-titulos': String(t.peso),
    } as Record<string, string>,
    /** Las serif quedan bien con el acento en cursiva; las condensadas no. */
    acentoCursiva: t.serif,
  };
}
