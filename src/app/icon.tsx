import { ImageResponse } from 'next/og';
import { NEGOCIO } from '@config/negocio';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

/** Favicon con la inicial en el color de marca (sustitúyelo por app/icon.png si el negocio tiene logo). */
export default function Icon() {
  const c = NEGOCIO.tema.colores;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: c.fondo, color: c.acento, fontSize: 44, fontWeight: 700, border: `4px solid ${c.acento}` }}>
        {NEGOCIO.nombre.charAt(0)}
      </div>
    ),
    size
  );
}
