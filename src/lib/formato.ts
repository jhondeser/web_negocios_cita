import type { Idioma } from '@config/tipos';
import { intlLocale } from './i18n';
import { textos } from './textos';

const eur = (l: Idioma) => new Intl.NumberFormat(intlLocale[l], { style: 'currency', currency: 'EUR', maximumFractionDigits: 2, minimumFractionDigits: 0 });

/** 16 → "16 €" (es) / "€16" (en) */
export function precio(valor: number | null, l: Idioma, desde = false) {
  const t = textos(l).formato;
  if (valor === null) return t.consultar;
  return `${desde ? `${t.desde} ` : ''}${eur(l).format(valor)}`;
}

/** 30 → "30 min", 90 → "1 h 30" (igual en ambos idiomas) */
export function duracion(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m}` : `${h} h`;
}

/** "2026-12-25" → "25 de diciembre" / "25 December" */
export function fechaCorta(iso: string, l: Idioma) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(intlLocale[l], { day: 'numeric', month: 'long', timeZone: 'UTC' });
}
