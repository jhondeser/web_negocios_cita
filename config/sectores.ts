import type { Sector } from './tipos';

/**
 * Lo que cambia de un sector a otro además del contenido: vocabulario, tipo de negocio para Google
 * y el motivo del visual generativo cuando aún no hay fotos.
 * Cambiar `sector` en negocio.ts ya aplica todo esto.
 */
export type PresetSector = {
  etiqueta: string;
  /** Tipo schema.org más preciso disponible. */
  schema: string;
  reservar: string;
  /** Versión corta para la barra inferior (cabe en ~150 px) */
  reservarCorto: string;
  /** Título de la galería */
  trabajos: string;
  /** Título del equipo */
  equipo: string;
  /** "Con quién": barbero, profesional, tatuador… */
  profesional: string;
  /** Motivo del visual generativo */
  motivo: 'franjas' | 'puntos' | 'ondas' | 'trazos' | 'arcos' | 'rejilla';
};

export const SECTORES: Record<Sector, PresetSector> = {
  barberia: {
    etiqueta: 'Barbería',
    schema: 'HairSalon',
    reservar: 'Reservar cita',
    reservarCorto: 'Reservar',
    trabajos: 'Trabajos',
    equipo: 'Barberos',
    profesional: 'barbero',
    motivo: 'franjas',
  },
  peluqueria: {
    etiqueta: 'Peluquería',
    schema: 'HairSalon',
    reservar: 'Pedir cita',
    reservarCorto: 'Pedir cita',
    trabajos: 'Trabajos',
    equipo: 'El equipo',
    profesional: 'estilista',
    motivo: 'ondas',
  },
  unas: {
    etiqueta: 'Estudio de uñas',
    schema: 'NailSalon',
    reservar: 'Pedir cita',
    reservarCorto: 'Pedir cita',
    trabajos: 'Diseños',
    equipo: 'Manicuristas',
    profesional: 'manicurista',
    motivo: 'puntos',
  },
  estetica: {
    etiqueta: 'Centro de estética',
    schema: 'BeautySalon',
    reservar: 'Pedir cita',
    reservarCorto: 'Pedir cita',
    trabajos: 'El centro',
    equipo: 'El equipo',
    profesional: 'profesional',
    motivo: 'ondas',
  },
  tatuajes: {
    etiqueta: 'Estudio de tatuajes',
    schema: 'TattooParlor',
    reservar: 'Pedir presupuesto',
    reservarCorto: 'Presupuesto',
    trabajos: 'Portfolio',
    equipo: 'Artistas',
    profesional: 'artista',
    motivo: 'trazos',
  },
  fisio: {
    etiqueta: 'Fisioterapia',
    schema: 'Physiotherapy',
    reservar: 'Pedir cita',
    reservarCorto: 'Pedir cita',
    trabajos: 'La clínica',
    equipo: 'Fisioterapeutas',
    profesional: 'fisio',
    motivo: 'arcos',
  },
  entrenador: {
    etiqueta: 'Entrenamiento personal',
    schema: 'SportsActivityLocation',
    reservar: 'Reservar sesión',
    reservarCorto: 'Reservar',
    trabajos: 'Entrenamientos',
    equipo: 'Entrenadores',
    profesional: 'entrenador',
    motivo: 'rejilla',
  },
};
