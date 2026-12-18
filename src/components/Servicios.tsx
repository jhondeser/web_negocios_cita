import { NEGOCIO } from '@config/negocio';
import { duracion, precio } from '@/lib/formato';
import BotonReservar from './BotonReservar';
import Seccion from './Seccion';
import Reveal from './Reveal';

/** Lista vertical tipo carta: nombre y duración a la izquierda, precio y "Reservar" a la derecha. */
export default function Servicios({ acentoCursiva }: { acentoCursiva: boolean }) {
  const grupos = new Map<string, typeof NEGOCIO.servicios>();
  for (const s of NEGOCIO.servicios) {
    const k = s.categoria ?? '';
    grupos.set(k, [...(grupos.get(k) ?? []), s]);
  }
  return (
    <Seccion id="servicios" seccion="servicios" etiqueta="Servicios" titulo="Servicios" acento="y precios" acentoCursiva={acentoCursiva}>
      <div className="grid lg:grid-cols-2 gap-x-14 gap-y-8">
        {[...grupos].map(([categoria, lista]) => (
          <Reveal key={categoria || 'todos'}>
            {categoria && <h3 className="text-[11px] uppercase tracking-[0.3em] text-texto/50 mb-1">{categoria}</h3>}
            <ul className="border-t border-texto/12">
              {lista.map((s) => (
                <li key={s.nombre} className="flex items-start gap-4 py-4 border-b border-texto/10">
                  <div className="min-w-0 flex-1">
                    <p className="text-[17px] font-medium leading-snug">{s.nombre}</p>
                    {s.descripcion && <p className="mt-1 text-sm text-texto/60 leading-snug line-clamp-2">{s.descripcion}</p>}
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.15em] text-texto/45">
                      {duracion(s.duracion)}
                      {s.destacado && <span className="px-1.5 py-0.5 text-[10px] bg-acento text-sobre-acento rounded-marca">Más pedido</span>}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-lg tabular-nums text-acento font-medium">{precio(s.precio, s.desde)}</span>
                    <BotonReservar
                      servicio={s.nombre}
                      enlaceServicio={s.enlaceReserva}
                      etiqueta={`Reservar ${s.nombre}`}
                      className="min-h-11 inline-flex items-center px-4 rounded-marca border border-texto/25 text-xs uppercase tracking-[0.15em] hover:border-acento hover:text-acento transition-colors"
                    >
                      Reservar
                    </BotonReservar>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-xs text-texto/45">Precios con IVA incluido.</p>
    </Seccion>
  );
}
