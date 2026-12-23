import { NEGOCIO } from '@config/negocio';
import type { Idioma } from '@config/tipos';
import { IDIOMA_PRINCIPAL, intlLocale } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import Icono from './Icono';
import Seccion from './Seccion';

const Estrellas = ({ nota, l, className = 'w-4 h-4' }: { nota: number; l: Idioma; className?: string }) => (
  <span className="inline-flex text-acento" role="img" aria-label={textos(l).resenas.estrellas(nota.toLocaleString(intlLocale[l]))}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Icono key={n} n="estrella" className={`${className} ${n <= Math.round(nota) ? '' : 'opacity-25'}`} />
    ))}
  </span>
);

/**
 * Reseñas "estilo Google". Importante: con un negocio real, copia SUS reseñas de Google.
 * NO se publica aggregateRating en schema.org: Google no acepta valoraciones de un negocio
 * sobre sí mismo (self-serving reviews) y puede penalizarlo.
 */
export default function Resenas({ acentoCursiva, l }: { acentoCursiva: boolean; l: Idioma }) {
  const t = textos(l).resenas;
  // Las reseñas se muestran tal cual se escribieron (no se traducen: son citas reales)
  const otroIdioma = l !== IDIOMA_PRINCIPAL;
  const r = NEGOCIO.resenas;
  return (
    <Seccion id="resenas" seccion="resenas" etiqueta={t.etiqueta} titulo={t.titulo} acento={t.acento} acentoCursiva={acentoCursiva}>
      <div className="flex items-center gap-5 mb-6">
        <p className="titulo text-7xl leading-none tabular-nums">{r.nota.toLocaleString(intlLocale[l])}</p>
        <div>
          <Estrellas nota={r.nota} l={l} className="w-5 h-5" />
          <p className="mt-1 text-sm text-texto/65 flex items-center gap-1.5">
            <Icono n="google" className="w-4 h-4" /> {t.enGoogle(r.total)}
          </p>
          {r.ejemplo && (
            <p className="mt-1.5 inline-block text-[10px] uppercase tracking-[0.2em] px-1.5 py-0.5 border border-texto/25 text-texto/55">{t.ejemplo}</p>
          )}
        </div>
      </div>

      {otroIdioma && t.original && <p className="-mt-2 mb-4 text-xs text-texto/50">{t.original}</p>}
      <ul className="carrusel gap-3 -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible">
        {r.lista.map((x) => (
          <li key={x.autor} className="w-[84%] sm:w-[48%] md:w-auto bg-superficie rounded-marca p-5 border border-texto/8">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full grid place-items-center bg-acento/20 text-acento font-semibold" aria-hidden="true">
                {x.autor.charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="font-medium truncate">{x.autor}</p>
                <p lang={IDIOMA_PRINCIPAL} className="text-xs text-texto/50">{x.fecha}</p>
              </div>
            </div>
            <div className="mt-3">
              <Estrellas nota={x.nota} l={l} />
            </div>
            <p lang={IDIOMA_PRINCIPAL} className="mt-2 text-[15px] leading-relaxed text-texto/80 line-clamp-5">{x.texto}</p>
          </li>
        ))}
      </ul>

      {r.urlGoogle && (
        <a
          href={r.urlGoogle}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 min-h-12 inline-flex items-center gap-2 px-5 rounded-marca border border-texto/25 text-xs uppercase tracking-[0.16em] hover:bg-texto hover:text-fondo transition-colors"
        >
          {t.verTodas} <Icono n="flecha" className="w-4 h-4" />
        </a>
      )}
    </Seccion>
  );
}
