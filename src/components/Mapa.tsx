'use client';

import { useState } from 'react';
import { NEGOCIO } from '@config/negocio';
import { mapsEmbedSrc } from '@/lib/reservas';
import { textos } from '@/lib/textos';
import { useIdioma } from '@/lib/useIdioma';
import Icono from './Icono';

/**
 * Fachada de mapa: el iframe de Google Maps pesa ~1 MB y pone cookies de terceros.
 * Hasta que se toca, solo es un dibujo (0 peticiones). Mejor carga y mejor RGPD.
 */
export default function Mapa() {
  const l = useIdioma();
  const t = textos(l).mapa;
  const [cargar, setCargar] = useState(false);
  return (
    <div className="relative mt-5 aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-marca bg-superficie border border-texto/10">
      {cargar ? (
        <iframe src={mapsEmbedSrc(l)} title={t.titulo(NEGOCIO.nombre)} className="absolute inset-0 w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <button type="button" onClick={() => setCargar(true)} className="absolute inset-0 w-full h-full group" aria-label={t.cargar}>
          <svg className="absolute inset-0 w-full h-full text-texto" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g stroke="currentColor" strokeOpacity="0.12" fill="none">
              <path d="M-10 80 L410 40 M-10 190 L410 230 M60 -10 L120 310 M250 -10 L210 310 M330 -10 L380 310" strokeWidth="10" />
              <path d="M-10 130 L410 120 M150 -10 L170 310 M-10 260 Q200 200 410 280" strokeWidth="4" />
            </g>
            <circle cx="190" cy="150" r="34" fill="var(--c-acento)" fillOpacity="0.15" />
          </svg>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full text-acento">
            <Icono n="pin" className="w-10 h-10" />
          </span>
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 min-h-11 inline-flex items-center px-4 rounded-marca bg-fondo/85 text-xs uppercase tracking-[0.15em] whitespace-nowrap">
            {t.toca}
          </span>
        </button>
      )}
    </div>
  );
}
