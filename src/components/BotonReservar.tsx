'use client';

import { NEGOCIO } from '@config/negocio';

/** servicio = índice en NEGOCIO.servicios (independiente del idioma) */
export type DetalleReserva = { servicio?: number; profesional?: string };
export const EVENTO_RESERVA = 'abrir-reserva';

/** Abre la hoja de reserva (WhatsApp o reserva incrustada) desde cualquier parte de la página. */
export function abrirReserva(detalle: DetalleReserva = {}) {
  window.dispatchEvent(new CustomEvent<DetalleReserva>(EVENTO_RESERVA, { detail: detalle }));
}

/**
 * Botón de reservar. Según config:
 * - reservas.modo 'enlace' (sin incrustar): enlace directo a Booksy/Treatwell en otra pestaña.
 * - 'whatsapp' o 'enlace' incrustado: abre la hoja de reserva.
 */
export default function BotonReservar({
  servicio,
  profesional,
  enlaceServicio,
  className,
  children,
  etiqueta,
}: DetalleReserva & { enlaceServicio?: string; className: string; children: React.ReactNode; etiqueta?: string }) {
  const r = NEGOCIO.reservas;
  if (r.modo === 'enlace' && !r.incrustar) {
    return (
      <a href={enlaceServicio ?? r.enlace} target="_blank" rel="noopener noreferrer" className={className} aria-label={etiqueta}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={() => abrirReserva({ servicio, profesional })} className={className} aria-label={etiqueta} aria-haspopup="dialog">
      {children}
    </button>
  );
}
