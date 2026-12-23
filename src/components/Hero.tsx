import { NEGOCIO } from '@config/negocio';
import type { Idioma } from '@config/tipos';
import { sectorTx, tx } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import Foto from './Foto';
import EstadoAbierto from './EstadoAbierto';
import BotonReservar from './BotonReservar';
import Icono from './Icono';

/**
 * Portada pensada para el móvil: foto a sangre, nombre/eslogan abajo (zona del pulgar)
 * y "Reservar cita" visible sin hacer scroll incluso en 360×640.
 */
export default function Hero({ acentoCursiva, l }: { acentoCursiva: boolean; l: Idioma }) {
  const sector = sectorTx(l);
  const aviso = tx(NEGOCIO.aviso, l);
  const d = NEGOCIO.direccion;
  return (
    <section id="inicio" className="relative min-h-[calc(100svh-4.75rem)] lg:min-h-[92svh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <Foto foto={NEGOCIO.hero.foto} l={l} sizes="100vw" priority grande />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-fondo via-fondo/55 to-fondo/10" />
      <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-fondo/85 via-fondo/25 to-transparent" />

      <div className="relative w-full max-w-6xl mx-auto px-5 sm:px-6 pt-24 pb-7 md:pb-16">
        <div className="max-w-2xl">
          {aviso && (
            <p role="note" className="animate-fade-up mb-5 inline-flex items-start gap-2 px-3 py-2 rounded-marca bg-acento text-sobre-acento text-sm font-medium">
              <Icono n="reloj" className="w-4 h-4 mt-0.5 shrink-0" /> {aviso}
            </p>
          )}
          <p className="animate-fade-up etiqueta mb-4">
            {sector.etiqueta}
            {d.barrio ? ` · ${d.barrio}` : ''} · {d.ciudad}
          </p>
          <h1 className="animate-fade-up titulo text-[clamp(3.1rem,15.5vw,7rem)]" style={{ animationDelay: '80ms' }}>
            {tx(NEGOCIO.eslogan.linea, l)}
            <br />
            <span className={`text-acento ${acentoCursiva ? 'italic' : ''}`}>{tx(NEGOCIO.eslogan.acento, l)}</span>
          </h1>
          <p className="animate-fade-up mt-4 text-[15px] leading-relaxed text-texto/75 max-w-md" style={{ animationDelay: '160ms' }}>
            {tx(NEGOCIO.descripcion, l)}
          </p>
          <EstadoAbierto className="animate-fade-up mt-4 text-[13px] text-texto/85" />

          <div className="animate-fade-up mt-6 grid grid-cols-[1fr_auto] sm:flex gap-3" style={{ animationDelay: '220ms' }}>
            <BotonReservar className="min-h-14 inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 rounded-marca bg-acento text-sobre-acento text-sm font-semibold uppercase tracking-[0.12em] whitespace-nowrap hover:brightness-110">
              <Icono n="calendario" className="w-5 h-5" />
              {sector.reservar}
            </BotonReservar>
            <a
              href="#servicios"
              className="min-h-14 inline-flex items-center justify-center px-5 rounded-marca border border-texto/35 text-sm uppercase tracking-[0.14em] hover:bg-texto hover:text-fondo transition-colors"
            >
              {textos(l).hero.precios}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
