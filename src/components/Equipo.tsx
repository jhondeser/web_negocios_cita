import { NEGOCIO } from '@config/negocio';
import { SECTORES } from '@config/sectores';
import Foto from './Foto';
import BotonReservar from './BotonReservar';
import Seccion from './Seccion';

export default function Equipo({ acentoCursiva }: { acentoCursiva: boolean }) {
  const sector = SECTORES[NEGOCIO.sector];
  const porWhatsapp = NEGOCIO.reservas.modo === 'whatsapp';
  return (
    <Seccion id="equipo" seccion="equipo" etiqueta={sector.equipo} titulo="Quién te" acento="atiende" acentoCursiva={acentoCursiva}>
      <ul className="carrusel gap-3 -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
        {NEGOCIO.equipo.map((p, n) => (
          <li key={p.nombre} className="w-[64%] sm:w-[40%] md:w-auto">
            <div className="relative aspect-[3/4] overflow-hidden rounded-marca">
              <Foto foto={p.foto} semilla={n + 20} sizes="(min-width: 768px) 33vw, 64vw" />
            </div>
            <p className="titulo text-3xl mt-3">{p.nombre}</p>
            <p className="text-sm text-texto/60 mt-1">{p.especialidad}</p>
            {porWhatsapp && (
              <BotonReservar
                profesional={p.nombre}
                className="mt-3 min-h-11 inline-flex items-center px-4 rounded-marca border border-texto/25 text-xs uppercase tracking-[0.15em] hover:border-acento hover:text-acento transition-colors"
              >
                Reservar con {p.nombre}
              </BotonReservar>
            )}
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
