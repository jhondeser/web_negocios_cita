import { NEGOCIO } from '@config/negocio';
import { SECTORES } from '@config/sectores';
import type { Idioma, Texto } from '@config/tipos';

/** Idiomas activos (de negocio.ts). El primero es el principal. */
export const IDIOMAS: Idioma[] = NEGOCIO.idiomas.length ? NEGOCIO.idiomas : ['es'];
export const IDIOMA_PRINCIPAL: Idioma = IDIOMAS[0];
export const BILINGUE = IDIOMAS.length > 1;

export function esIdioma(v: string | undefined): v is Idioma {
  return !!v && (IDIOMAS as string[]).includes(v);
}

/** Resuelve un texto traducible. Si falta la traducción, usa el español. */
export function tx(t: Texto | undefined, l: Idioma): string {
  if (t === undefined) return '';
  if (typeof t === 'string') return t;
  return t[l] ?? t.es;
}

/** Vocabulario del sector en el idioma pedido. */
export const sectorTx = (l: Idioma) => SECTORES[NEGOCIO.sector].textos[l];

export const intlLocale: Record<Idioma, string> = { es: 'es-ES', en: 'en-GB' };
export const ogLocale: Record<Idioma, string> = { es: 'es_ES', en: 'en_GB' };
export const nombreIdioma: Record<Idioma, string> = { es: 'Español', en: 'English' };

/** Cambia el prefijo de idioma de una ruta: /es → /en (el #ancla se conserva aparte). */
export function rutaEnIdioma(pathname: string, l: Idioma): string {
  const partes = pathname.split('/');
  if (esIdioma(partes[1])) partes[1] = l;
  else partes.splice(1, 0, l);
  return partes.join('/') || `/${l}`;
}
