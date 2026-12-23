import type { MetadataRoute } from 'next';
import { NEGOCIO } from '@config/negocio';
import { BILINGUE, IDIOMAS } from '@/lib/i18n';

/** Cada idioma aparece enlazado con los demás (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  return IDIOMAS.map((l) => ({
    url: `${NEGOCIO.url}/${l}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 1,
    ...(BILINGUE && { alternates: { languages: Object.fromEntries(IDIOMAS.map((x) => [x, `${NEGOCIO.url}/${x}`])) } }),
  }));
}
