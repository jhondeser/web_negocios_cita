import { NEGOCIO } from '@config/negocio';
import type { Idioma } from '@config/tipos';
import { sectorTx, tx } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import Foto from './Foto';
import BotonReservar from './BotonReservar';
import Seccion from './Seccion';

export default function Equipo({ acentoCursiva, l }: { acentoCursiva: boolean; l: Idioma }) {
  const sector = sectorTx(l);
  const t = textos(l).equipo;
  const porWhatsapp = NEGOCIO.reservas.modo === 'whatsapp';
  return (
    <Seccion id="equipo" seccion="equipo" etiqueta={sector.equipo} titulo={t.titulo} acento={t.acento} acentoCursiva={acentoCursiva}>
      <ul className="carrusel gap-3 -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
        {NEGOCIO.equipo.map((p, n) => (
          <li key={p.nombre} className="w-[64%] sm:w-[40%] md:w-auto">
            <div className="relative aspect-[3/4] overflow-hidden rounded-marca">
              <Foto foto={p.foto} l={l} semilla={n + 20} sizes="(min-width: 768px) 33vw, 64vw" />
            </div>
            <p className="titulo text-3xl mt-3">{p.nombre}</p>
            <p className="text-sm text-texto/60 mt-1">{tx(p.especialidad, l)}</p>
            {porWhatsapp && (
              <BotonReservar
                profesional={p.nombre}
                className="mt-3 min-h-11 inline-flex items-center px-4 rounded-marca border border-texto/25 text-xs uppercase tracking-[0.15em] hover:border-acento hover:text-acento transition-colors"
              >
                {t.reservarCon(p.nombre)}
              </BotonReservar>
            )}
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
