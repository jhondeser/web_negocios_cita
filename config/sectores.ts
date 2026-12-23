import type { Idioma, Sector } from './tipos';

/**
 * Lo que cambia de un sector a otro además del contenido: vocabulario (en cada idioma),
 * tipo de negocio para Google y el motivo del visual generativo cuando aún no hay fotos.
 * Cambiar `sector` en negocio.ts ya aplica todo esto.
 */
export type TextosSector = {
  etiqueta: string;
  reservar: string;
  /** Versión corta para la barra inferior (cabe en ~150 px) */
  reservarCorto: string;
  /** Título de la galería */
  trabajos: string;
  /** Título del equipo */
  equipo: string;
  /** "Con quién": barbero, profesional, tatuador… */
  profesional: string;
};

export type PresetSector = {
  /** Tipo schema.org más preciso disponible. */
  schema: string;
  /** Motivo del visual generativo */
  motivo: 'franjas' | 'puntos' | 'ondas' | 'trazos' | 'arcos' | 'rejilla';
  textos: Record<Idioma, TextosSector>;
};

export const SECTORES: Record<Sector, PresetSector> = {
  barberia: {
    schema: 'HairSalon',
    motivo: 'franjas',
    textos: {
      es: { etiqueta: 'Barbería', reservar: 'Reservar cita', reservarCorto: 'Reservar', trabajos: 'Trabajos', equipo: 'Barberos', profesional: 'barbero' },
      en: { etiqueta: 'Barbershop', reservar: 'Book now', reservarCorto: 'Book', trabajos: 'Our work', equipo: 'Barbers', profesional: 'barber' },
    },
  },
  peluqueria: {
    schema: 'HairSalon',
    motivo: 'ondas',
    textos: {
      es: { etiqueta: 'Peluquería', reservar: 'Pedir cita', reservarCorto: 'Pedir cita', trabajos: 'Trabajos', equipo: 'El equipo', profesional: 'estilista' },
      en: { etiqueta: 'Hair salon', reservar: 'Book now', reservarCorto: 'Book', trabajos: 'Our work', equipo: 'The team', profesional: 'stylist' },
    },
  },
  unas: {
    schema: 'NailSalon',
    motivo: 'puntos',
    textos: {
      es: { etiqueta: 'Estudio de uñas', reservar: 'Pedir cita', reservarCorto: 'Pedir cita', trabajos: 'Diseños', equipo: 'Manicuristas', profesional: 'manicurista' },
      en: { etiqueta: 'Nail studio', reservar: 'Book now', reservarCorto: 'Book', trabajos: 'Designs', equipo: 'Nail artists', profesional: 'nail artist' },
    },
  },
  estetica: {
    schema: 'BeautySalon',
    motivo: 'ondas',
    textos: {
      es: { etiqueta: 'Centro de estética', reservar: 'Pedir cita', reservarCorto: 'Pedir cita', trabajos: 'El centro', equipo: 'El equipo', profesional: 'profesional' },
      en: { etiqueta: 'Beauty salon', reservar: 'Book now', reservarCorto: 'Book', trabajos: 'The salon', equipo: 'The team', profesional: 'specialist' },
    },
  },
  tatuajes: {
    schema: 'TattooParlor',
    motivo: 'trazos',
    textos: {
      es: { etiqueta: 'Estudio de tatuajes', reservar: 'Pedir presupuesto', reservarCorto: 'Presupuesto', trabajos: 'Portfolio', equipo: 'Artistas', profesional: 'artista' },
      en: { etiqueta: 'Tattoo studio', reservar: 'Get a quote', reservarCorto: 'Quote', trabajos: 'Portfolio', equipo: 'Artists', profesional: 'artist' },
    },
  },
  fisio: {
    schema: 'Physiotherapy',
    motivo: 'arcos',
    textos: {
      es: { etiqueta: 'Fisioterapia', reservar: 'Pedir cita', reservarCorto: 'Pedir cita', trabajos: 'La clínica', equipo: 'Fisioterapeutas', profesional: 'fisio' },
      en: { etiqueta: 'Physiotherapy', reservar: 'Book an appointment', reservarCorto: 'Book', trabajos: 'The clinic', equipo: 'Physiotherapists', profesional: 'physio' },
    },
  },
  entrenador: {
    schema: 'SportsActivityLocation',
    motivo: 'rejilla',
    textos: {
      es: { etiqueta: 'Entrenamiento personal', reservar: 'Reservar sesión', reservarCorto: 'Reservar', trabajos: 'Entrenamientos', equipo: 'Entrenadores', profesional: 'entrenador' },
      en: { etiqueta: 'Personal training', reservar: 'Book a session', reservarCorto: 'Book', trabajos: 'Training', equipo: 'Trainers', profesional: 'trainer' },
    },
  },
};
