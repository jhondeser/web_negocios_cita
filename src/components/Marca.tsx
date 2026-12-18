import Image from 'next/image';
import { NEGOCIO } from '@config/negocio';

/** Logo del negocio o, si no hay, monograma con la inicial en el color de acento. */
export default function Marca({ conNombre = true }: { conNombre?: boolean }) {
  const nombre = NEGOCIO.nombreCorto ?? NEGOCIO.nombre;
  if (NEGOCIO.logo) {
    return (
      <Image src={NEGOCIO.logo.src} alt={NEGOCIO.nombre} width={NEGOCIO.logo.ancho} height={NEGOCIO.logo.alto} className="h-8 w-auto" priority />
    );
  }
  return (
    <span className="flex items-center gap-2.5 min-w-0">
      <span className="shrink-0 grid place-items-center w-9 h-9 rounded-marca border border-acento text-acento titulo text-lg leading-none" aria-hidden="true">
        {nombre.charAt(0)}
      </span>
      {conNombre && <span className="min-w-0 text-[13px] font-semibold tracking-[0.25em] xl:tracking-[0.2em] uppercase truncate">{nombre}</span>}
    </span>
  );
}
