import { NEGOCIO } from '@config/negocio';

export const telHref = () => `tel:${NEGOCIO.contacto.telefono.replace(/[^\d+]/g, '')}`;

/** Enlace wa.me con mensaje prellenado (funciona igual en app y en WhatsApp Web). */
export const waHref = (texto?: string) =>
  `https://wa.me/${NEGOCIO.contacto.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;

export function mensajeReserva(o: { servicio?: string; dia?: string; franja?: string; profesional?: string; nombre?: string }) {
  const partes = [`Hola${o.nombre ? `, soy ${o.nombre.trim()}` : ''}. Quiero reservar`];
  partes.push(o.servicio ? `*${o.servicio}*` : 'una cita');
  if (o.dia) partes.push(o.dia);
  if (o.franja && o.franja !== 'cualquiera') partes.push(`por la ${o.franja}`);
  if (o.profesional) partes.push(`con ${o.profesional}`);
  return `${partes.join(' ')}. ¿Tenéis hueco?`;
}

export const mapsDireccionesHref = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${NEGOCIO.direccion.lat},${NEGOCIO.direccion.lng}`;

export const mapsEmbedSrc = () =>
  `https://www.google.com/maps?q=${NEGOCIO.direccion.lat},${NEGOCIO.direccion.lng}&z=16&output=embed`;
