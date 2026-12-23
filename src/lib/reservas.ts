import { NEGOCIO } from '@config/negocio';

export const telHref = () => `tel:${NEGOCIO.contacto.telefono.replace(/[^\d+]/g, '')}`;

/** Enlace wa.me con mensaje prellenado (funciona igual en app y en WhatsApp Web). */
export const waHref = (texto?: string) =>
  `https://wa.me/${NEGOCIO.contacto.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;

export const mapsDireccionesHref = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${NEGOCIO.direccion.lat},${NEGOCIO.direccion.lng}`;

/** hl = idioma de las etiquetas del mapa */
export const mapsEmbedSrc = (hl: string = 'es') =>
  `https://www.google.com/maps?q=${NEGOCIO.direccion.lat},${NEGOCIO.direccion.lng}&z=16&hl=${hl}&output=embed`;
