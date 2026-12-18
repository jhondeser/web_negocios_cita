import type { MetadataRoute } from 'next';
import { NEGOCIO } from '@config/negocio';

/**
 * robots.txt permite el rastreo también en demo: así WhatsApp puede leer la vista previa (Open Graph).
 * En demo la página lleva <meta name="robots" content="noindex"> (ver layout.tsx), así que no se indexa.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin' },
    ...(!NEGOCIO.demo.activo && { sitemap: `${NEGOCIO.url}/sitemap.xml` }),
  };
}
