import { NEGOCIO } from '@config/negocio';
import type { Nivel, Seccion } from '@config/tipos';

/** Qué incluye cada nivel de producto. */
export const NIVELES: { id: Nivel; nombre: string; precio: string; incluye: string }[] = [
  { id: 'presencia', nombre: 'Presencia', precio: 'desde 300 €', incluye: 'Portada, servicios, horario y contacto' },
  { id: 'escaparate', nombre: 'Escaparate', precio: '400 €', incluye: '+ galería, equipo y reseñas' },
  { id: 'autonomo', nombre: 'Autónomo', precio: '700 €', incluye: '+ panel para editarlo desde el móvil' },
];

const ORDEN: Record<Nivel, number> = { presencia: 0, escaparate: 1, autonomo: 2 };

/** Nivel mínimo en el que aparece cada sección. */
export const NIVEL_MINIMO: Record<Seccion, Nivel> = {
  servicios: 'presencia',
  horario: 'presencia',
  galeria: 'escaparate',
  equipo: 'escaparate',
  resenas: 'escaparate',
};

const tieneContenido = (s: Seccion) =>
  s === 'galeria' ? NEGOCIO.galeria.length > 0 : s === 'equipo' ? NEGOCIO.equipo.length > 0 : s === 'resenas' ? NEGOCIO.resenas.lista.length > 0 : true;

export const incluye = (nivel: Nivel, s: Seccion) => ORDEN[nivel] >= ORDEN[NIVEL_MINIMO[s]];

/**
 * ¿Se renderiza la sección?
 * - Fuera de la demo: solo si el nivel contratado la incluye.
 * - En la demo: se renderizan todas y el selector las oculta/enseña al momento (sin recargar).
 * En ambos casos: `secciones.x = false` la quita y sin contenido no se pinta.
 */
export function seRenderiza(s: Seccion) {
  if (NEGOCIO.secciones?.[s] === false || !tieneContenido(s)) return false;
  return NEGOCIO.demo.activo ? true : incluye(NEGOCIO.nivel, s);
}
