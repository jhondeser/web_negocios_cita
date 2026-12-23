import { NEGOCIO } from '@config/negocio';
import type { Idioma } from '@config/tipos';
import { sectorTx } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { telHref, waHref } from '@/lib/reservas';
import Marca from './Marca';
import Icono from './Icono';

export default function Pie({ l }: { l: Idioma }) {
  const t = textos(l).pie;
  const c = NEGOCIO.contacto;
  const d = NEGOCIO.direccion;
  const redes = [
    c.instagram && { n: 'instagram' as const, url: c.instagram, nombre: 'Instagram' },
    c.tiktok && { n: 'tiktok' as const, url: c.tiktok, nombre: 'TikTok' },
    c.facebook && { n: 'facebook' as const, url: c.facebook, nombre: 'Facebook' },
  ].filter(Boolean) as { n: 'instagram' | 'tiktok' | 'facebook'; url: string; nombre: string }[];

  return (
    <footer className="border-t border-texto/10 bg-superficie/40">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="min-w-0">
          <Marca />
          <p className="mt-4 text-sm text-texto/60 max-w-xs">
            {t.lema(sectorTx(l).etiqueta, `${d.barrio ? `${d.barrio}, ` : ''}${d.ciudad}`)}
          </p>
          {redes.length > 0 && (
            <ul className="mt-4 flex gap-1 -ml-3">
              {redes.map((r) => (
                <li key={r.n}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="w-11 h-11 grid place-items-center text-texto/75 hover:text-acento" aria-label={t.red(r.nombre, NEGOCIO.nombre)}>
                    <Icono n={r.n} className="w-[22px] h-[22px]" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <ul className="text-sm space-y-1">
          <li>
            <a href={telHref()} className="min-h-11 inline-flex items-center gap-3 hover:text-acento">
              <Icono n="telefono" className="w-4 h-4 text-acento" /> {c.telefono}
            </a>
          </li>
          <li>
            <a href={waHref()} target="_blank" rel="noopener noreferrer" className="min-h-11 inline-flex items-center gap-3 hover:text-acento">
              <Icono n="whatsapp" className="w-4 h-4 text-acento" /> WhatsApp
            </a>
          </li>
          {c.email && (
            <li>
              <a href={`mailto:${c.email}`} className="min-h-11 inline-flex items-center gap-3 hover:text-acento break-all">
                <Icono n="email" className="w-4 h-4 text-acento shrink-0" /> {c.email}
              </a>
            </li>
          )}
        </ul>

        <address className="not-italic text-sm text-texto/65 leading-relaxed">
          {d.calle}
          <br />
          {d.cp} {d.ciudad} ({d.provincia})
        </address>
      </div>
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-5 border-t border-texto/10 flex flex-wrap justify-between gap-3 text-[11px] uppercase tracking-[0.15em] text-texto/45">
        <p>
          © {new Date().getFullYear()} {NEGOCIO.nombre}
        </p>
        {NEGOCIO.credito &&
          (NEGOCIO.credito.url ? (
            <a href={NEGOCIO.credito.url} target="_blank" rel="noopener" className="hover:text-texto">
              {NEGOCIO.credito.texto}
            </a>
          ) : (
            <p>{NEGOCIO.credito.texto}</p>
          ))}
      </div>
    </footer>
  );
}
