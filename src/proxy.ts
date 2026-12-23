import { NextResponse, type NextRequest } from 'next/server';
import type { Idioma } from '@config/tipos';
import { IDIOMAS, IDIOMA_PRINCIPAL, esIdioma } from '@/lib/i18n';

/**
 * Las rutas sin idioma (/, /loquesea) se redirigen a /es o /en según el idioma del navegador,
 * igual que en web_restaurantes. Con un solo idioma, siempre al principal.
 * Next 16: este archivo sustituye a middleware.ts.
 */
function idiomaPreferido(req: NextRequest): Idioma {
  if (IDIOMAS.length === 1) return IDIOMA_PRINCIPAL;
  const cabecera = req.headers.get('accept-language') ?? '';
  const pedidos = cabecera
    .split(',')
    .map((parte) => {
      const [tag, q] = parte.trim().split(';q=');
      return { l: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  return (pedidos.find((p) => esIdioma(p.l))?.l as Idioma | undefined) ?? IDIOMA_PRINCIPAL;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (esIdioma(pathname.split('/')[1])) return;
  const url = req.nextUrl.clone();
  url.pathname = `/${idiomaPreferido(req)}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Todo salvo recursos internos, API, el panel y archivos con extensión (imágenes, sitemap, robots…)
  matcher: ['/((?!_next|api|admin|opengraph-image|icon|.*\\..*).*)'],
};
