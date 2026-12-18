import { NEGOCIO } from '@config/negocio';
import type { Seccion as TSeccion } from '@config/tipos';
import { NIVEL_MINIMO } from '@/lib/niveles';

/** Envoltorio común: ancla, etiqueta numerada, título con acento y atributo de nivel para la demo. */
export default function Seccion({
  id,
  seccion,
  etiqueta,
  titulo,
  acento,
  acentoCursiva,
  children,
  className = '',
  extra,
}: {
  id: string;
  seccion: TSeccion;
  etiqueta: string;
  titulo: string;
  acento?: string;
  acentoCursiva: boolean;
  children: React.ReactNode;
  className?: string;
  extra?: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-t`}
      data-min-nivel={NEGOCIO.demo.activo ? NIVEL_MINIMO[seccion] : undefined}
      className={`seccion py-14 md:py-24 ${className}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-7 md:mb-10">
          <div className="min-w-0">
            <p className="etiqueta num mb-3">{etiqueta}</p>
            <h2 id={`${id}-t`} className="titulo text-[clamp(2.4rem,11vw,4.5rem)]">
              {titulo}
              {acento && (
                <>
                  {' '}
                  <span className={`text-acento ${acentoCursiva ? 'italic' : ''}`}>{acento}</span>
                </>
              )}
            </h2>
          </div>
          {extra}
        </div>
        {children}
      </div>
    </section>
  );
}
