import { ImageResponse } from 'next/og';
import { NEGOCIO } from '@config/negocio';
import { IDIOMA_PRINCIPAL as L, sectorTx, tx } from '@/lib/i18n';

export const alt = `${NEGOCIO.nombre} · ${sectorTx(L).etiqueta}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Tarjeta al compartir por WhatsApp/Instagram: se genera con los colores y textos de la config. */
export default function OpengraphImage() {
  const c = NEGOCIO.tema.colores;
  const d = NEGOCIO.direccion;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: `radial-gradient(circle at 80% 20%, ${c.acento}55 0%, ${c.fondo} 55%)`,
          color: c.texto,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 26, letterSpacing: 6, textTransform: 'uppercase' }}>
          <div style={{ width: 54, height: 54, border: `3px solid ${c.acento}`, color: c.acento, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }}>
            {NEGOCIO.nombre.charAt(0)}
          </div>
          {`${sectorTx(L).etiqueta} · ${d.barrio ?? d.ciudad}`}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 110, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>{NEGOCIO.nombre}</div>
          <div style={{ fontSize: 44, color: c.acento, marginTop: 18 }}>{`${tx(NEGOCIO.eslogan.linea, L)} ${tx(NEGOCIO.eslogan.acento, L)}`}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, opacity: 0.75 }}>{`${d.calle} · ${d.ciudad} · Reserva por WhatsApp`}</div>
      </div>
    ),
    size
  );
}
