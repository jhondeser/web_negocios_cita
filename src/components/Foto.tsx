import Image from 'next/image';
import type { Foto as TFoto } from '@config/tipos';
import Generativo from './Generativo';

/**
 * Foto optimizada (AVIF/WebP, tamaños responsive, lazy) o, si no hay `src`, visual generativo.
 * El contenedor padre debe ser `relative` y tener tamaño (aspect-ratio).
 */
export default function Foto({
  foto,
  sizes,
  priority = false,
  semilla = 0,
  className = 'object-cover',
  grande = false,
}: {
  foto?: TFoto;
  sizes: string;
  priority?: boolean;
  semilla?: number;
  className?: string;
  grande?: boolean;
}) {
  if (!foto?.src) return <Generativo semilla={semilla} etiqueta={foto?.alt} grande={grande} />;
  return (
    <Image
      src={foto.src}
      alt={foto.alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={priority ? 75 : 60}
      className={className}
      style={foto.posicion ? { objectPosition: foto.posicion } : undefined}
    />
  );
}
