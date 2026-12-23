'use client';

import { useParams } from 'next/navigation';
import type { Idioma } from '@config/tipos';
import { IDIOMA_PRINCIPAL, esIdioma } from './i18n';

/** Idioma actual en componentes de cliente (sale del segmento /[lang]). */
export function useIdioma(): Idioma {
  const p = useParams<{ lang?: string }>();
  return esIdioma(p?.lang) ? p.lang : IDIOMA_PRINCIPAL;
}
