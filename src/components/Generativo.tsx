import { SECTORES } from '@config/sectores';
import { NEGOCIO } from '@config/negocio';
import type { Idioma } from '@config/tipos';
import { textos } from '@/lib/textos';

/**
 * Visual generativo con los colores de la marca, mientras no hay fotos (misma idea que el fuego
 * de la web del restaurante). El motivo cambia con el sector. SVG puro: ~1 KB, sin peticiones.
 * El texto alternativo de la foto se muestra pequeño: así sabes qué foto va en cada hueco.
 */
export default function Generativo({ semilla = 0, etiqueta, l = 'es', grande = false }: { semilla?: number; etiqueta?: string; l?: Idioma; grande?: boolean }) {
  const motivo = SECTORES[NEGOCIO.sector].motivo;
  const id = `g${semilla}`;
  const giro = (semilla * 37) % 360;
  return (
    <div className="absolute inset-0 overflow-hidden bg-superficie" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 500">
        <defs>
          <radialGradient id={`${id}-luz`} cx={`${30 + ((semilla * 23) % 50)}%`} cy="35%" r="75%">
            <stop offset="0" stopColor="var(--c-acento)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--c-fondo)" stopOpacity="0" />
          </radialGradient>
          <pattern id={`${id}-p`} width="40" height="40" patternUnits="userSpaceOnUse" patternTransform={`rotate(${motivo === 'franjas' ? 35 : giro})`}>
            {motivo === 'franjas' && <rect width="14" height="40" fill="var(--c-acento)" opacity="0.16" />}
            {motivo === 'puntos' && <circle cx="20" cy="20" r="5" fill="var(--c-acento)" opacity="0.22" />}
            {motivo === 'ondas' && <path d="M0 20 Q10 8 20 20 T40 20" stroke="var(--c-acento)" strokeOpacity="0.3" fill="none" strokeWidth="2" />}
            {motivo === 'trazos' && <path d="M4 36 L36 4" stroke="var(--c-texto)" strokeOpacity="0.16" strokeWidth="1.2" />}
            {motivo === 'arcos' && <circle cx="0" cy="40" r="24" stroke="var(--c-acento)" strokeOpacity="0.25" fill="none" strokeWidth="1.5" />}
            {motivo === 'rejilla' && <path d="M0 0H40V40" stroke="var(--c-texto)" strokeOpacity="0.12" fill="none" />}
          </pattern>
        </defs>
        <rect width="400" height="500" fill={`url(#${id}-p)`} />
        <rect width="400" height="500" fill={`url(#${id}-luz)`} />
      </svg>
      {etiqueta && (
        <span className={`absolute left-3 ${grande ? 'top-20' : 'bottom-3'} right-3 text-[10px] uppercase tracking-[0.2em] text-texto/45 leading-snug`}>
          {textos(l).foto} · {etiqueta}
        </span>
      )}
    </div>
  );
}
