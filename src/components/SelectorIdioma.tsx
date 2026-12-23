'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { Idioma } from '@config/tipos';
import { IDIOMAS, rutaEnIdioma } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { useIdioma } from '@/lib/useIdioma';

/**
 * Cambio de idioma como en web_restaurantes: lleva a la misma página y a la misma sección (#servicios…)
 * en el otro idioma, sin saltar arriba.
 * Móvil: un solo botón con el otro idioma (cabe en 360 px junto al logo). Escritorio: ES | EN.
 */
export default function SelectorIdioma() {
  const l = useIdioma();
  const pathname = usePathname();
  const router = useRouter();
  const otros = IDIOMAS.filter((x) => x !== l);

  const ir = (e: React.MouseEvent<HTMLAnchorElement>, destino: Idioma) => {
    e.preventDefault();
    router.push(`${rutaEnIdioma(pathname, destino)}${window.location.hash}`, { scroll: false });
  };
  const enlace = (destino: Idioma, className: string) => (
    <Link
      key={destino}
      href={rutaEnIdioma(pathname, destino)}
      onClick={(e) => ir(e, destino)}
      hrefLang={destino}
      lang={destino}
      aria-label={textos(destino).cabecera.verEn}
      scroll={false}
      className={className}
    >
      {destino.toUpperCase()}
    </Link>
  );

  return (
    <>
      {/* Móvil: un toque cambia al otro idioma */}
      <div className="sm:hidden">
        {otros.map((d) => enlace(d, 'w-11 h-11 grid place-items-center rounded-marca border border-texto/25 text-[11px] font-semibold tracking-[0.12em] text-texto/85'))}
      </div>
      {/* Escritorio: segmentado, el actual marcado */}
      <div role="group" aria-label={textos(l).cabecera.idioma} className="hidden sm:flex items-stretch h-11 rounded-marca border border-texto/25 overflow-hidden text-[11px] tracking-[0.15em]">
        {IDIOMAS.map((d) =>
          d === l ? (
            <span key={d} aria-current="true" className="px-3 grid place-items-center bg-texto text-fondo font-semibold">
              {d.toUpperCase()}
            </span>
          ) : (
            enlace(d, 'px-3 grid place-items-center text-texto/65 hover:text-texto hover:bg-texto/10 transition-colors')
          )
        )}
      </div>
    </>
  );
}
