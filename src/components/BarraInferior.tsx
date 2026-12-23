import type { Idioma } from '@config/tipos';
import { sectorTx } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { telHref, waHref } from '@/lib/reservas';
import BotonReservar from './BotonReservar';
import Icono from './Icono';

/**
 * Barra fija inferior (solo móvil/tablet): las 3 acciones que importan, en la zona del pulgar.
 * Reservar va a la derecha y es la más grande (pulgar derecho, mayoría diestra).
 */
export default function BarraInferior({ l }: { l: Idioma }) {
  const t = textos(l).barra;
  const accion = 'min-h-14 flex flex-col items-center justify-center gap-1 rounded-marca text-[11px] uppercase tracking-[0.12em]';
  return (
    <nav
      aria-label={t.aria}
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-superficie/95 backdrop-blur-md border-t border-texto/10 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
    >
      <div className="max-w-lg mx-auto grid grid-cols-[1fr_1fr_1.6fr] gap-2">
        <a href={telHref()} className={`${accion} text-texto/85`}>
          <Icono n="telefono" className="w-[22px] h-[22px]" />
          {t.llamar}
        </a>
        <a href={waHref()} target="_blank" rel="noopener noreferrer" className={`${accion} text-texto/85`}>
          <Icono n="whatsapp" className="w-[22px] h-[22px]" />
          {t.whatsapp}
        </a>
        <BotonReservar className={`min-h-14 flex items-center justify-center gap-2 rounded-marca uppercase bg-acento text-sobre-acento font-semibold text-xs tracking-[0.14em]`}>
          <Icono n="calendario" className="w-5 h-5" />
          {sectorTx(l).reservarCorto}
        </BotonReservar>
      </div>
    </nav>
  );
}
