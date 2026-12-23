'use client';

import { useSyncExternalStore } from 'react';
import { NEGOCIO } from '@config/negocio';
import { SEMANA, ahoraLocal, proximosCierres, textoTramos, tramosDelDia } from '@/lib/horario';
import { fechaCorta } from '@/lib/formato';
import { mapsDireccionesHref, telHref } from '@/lib/reservas';
import { tx } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { useIdioma } from '@/lib/useIdioma';
import EstadoAbierto from './EstadoAbierto';
import Mapa from './Mapa';
import Icono from './Icono';
import Seccion from './Seccion';

const nada = () => () => {};

/** Horario con el día de hoy marcado + "abierto ahora" + dirección y mapa que carga al tocar. */
export default function Horario({ acentoCursiva }: { acentoCursiva: boolean }) {
  const l = useIdioma();
  const t = textos(l).horario;
  const hoy = useSyncExternalStore(nada, () => ahoraLocal().dia, () => -1);
  const cierres = useSyncExternalStore(nada, () => proximosCierres().join(','), () => '');
  const d = NEGOCIO.direccion;

  return (
    <Seccion id="horario" seccion="horario" etiqueta={t.etiqueta} titulo={t.titulo} acento={t.acento} acentoCursiva={acentoCursiva}>
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div>
          <div className="bg-superficie rounded-marca px-4 py-3.5 mb-5">
            <EstadoAbierto grande className="text-base font-medium" />
          </div>
          <ul className="border-t border-texto/12">
            {SEMANA.map((dia) => {
              const tramos = tramosDelDia(dia);
              const esHoy = dia === hoy;
              return (
                <li
                  key={dia}
                  className={`flex items-baseline justify-between gap-4 py-3 border-b border-texto/10 ${esHoy ? 'text-texto font-medium' : 'text-texto/65'}`}
                  aria-current={esHoy ? 'date' : undefined}
                >
                  <span className="capitalize flex items-center gap-2">
                    {esHoy && <span className="w-1.5 h-1.5 rounded-full bg-acento" aria-hidden="true" />}
                    {t.dias[dia]}
                    {esHoy && <span className="text-[10px] uppercase tracking-[0.2em] text-acento">{t.hoy}</span>}
                  </span>
                  <span className={`tabular-nums text-right ${tramos.length ? '' : 'text-texto/40'}`}>{textoTramos(tramos, l)}</span>
                </li>
              );
            })}
          </ul>
          {cierres && (
            <p className="mt-4 text-sm text-texto/60">
              {t.festivos(cierres.split(',').map((c) => fechaCorta(c, l)).join(', '))}
            </p>
          )}
        </div>

        <div>
          <address className="not-italic text-lg leading-relaxed">
            {d.calle}
            <br />
            <span className="text-texto/65">
              {d.cp} {d.ciudad}
              {d.barrio ? ` · ${d.barrio}` : ''}
            </span>
          </address>
          {d.comoLlegar && (
            <p className="mt-2 text-sm text-texto/60 flex items-center gap-2">
              <Icono n="pin" className="w-4 h-4 text-acento" /> {tx(d.comoLlegar, l)}
            </p>
          )}
          <Mapa />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={mapsDireccionesHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-12 inline-flex items-center justify-center gap-2 rounded-marca bg-texto text-fondo text-xs font-semibold uppercase tracking-[0.15em]"
            >
              <Icono n="pin" className="w-4 h-4" /> {t.comoLlegar}
            </a>
            <a href={telHref()} className="min-h-12 inline-flex items-center justify-center gap-2 rounded-marca border border-texto/30 text-xs uppercase tracking-[0.15em]">
              <Icono n="telefono" className="w-4 h-4" /> {t.llamar}
            </a>
          </div>
        </div>
      </div>
    </Seccion>
  );
}
