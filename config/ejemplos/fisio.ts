import type { Negocio } from '../tipos';

/**
 * Ejemplo: clínica de fisioterapia FICTICIA que ya usa una herramienta de reservas (opción A).
 * Para probarlo: en config/negocio.ts sustituye todo por
 *   export { NEGOCIO } from './ejemplos/fisio';
 */
export const NEGOCIO: Negocio = {
  sector: 'fisio',
  idiomas: ['es'],
  nivel: 'autonomo',
  secciones: { resenas: false },
  demo: { activo: true },
  url: 'https://fisio-albereda.vercel.app',

  nombre: 'Fisio Albereda',
  eslogan: { linea: 'Vuelve a moverte', acento: 'sin dolor.' },
  descripcion: 'Clínica de fisioterapia en Campanar, Valencia. Fisioterapia deportiva, suelo pélvico y punción seca. Cita online.',

  tema: {
    colores: { fondo: '#f4f7f6', superficie: '#ffffff', texto: '#14302b', acento: '#1f6f5f', sobreAcento: '#ffffff' },
    fuentes: { titulos: 'inter', texto: 'inter' },
    esquinas: 'suave',
  },

  hero: { foto: { alt: 'Fisioterapeuta tratando la rodilla de un paciente en camilla' } },

  servicios: [
    { nombre: 'Primera valoración', descripcion: 'Exploración y plan de tratamiento.', precio: 45, duracion: 60, destacado: true },
    { nombre: 'Sesión de fisioterapia', precio: 40, duracion: 45 },
    { nombre: 'Fisioterapia deportiva', precio: 45, duracion: 50 },
    { nombre: 'Punción seca', descripcion: 'Dentro de una sesión.', precio: 10, desde: true, duracion: 15 },
    { nombre: 'Bono 5 sesiones', precio: 180, duracion: 45 },
  ],

  galeria: [{ alt: 'Sala de tratamiento' }, { alt: 'Zona de ejercicio terapéutico' }, { alt: 'Recepción' }],

  equipo: [
    { nombre: 'Marta Ferrer', especialidad: 'Deportiva · Col. nº 0000' },
    { nombre: 'Pau Soler', especialidad: 'Suelo pélvico · Col. nº 0000' },
  ],

  resenas: { ejemplo: true, nota: 4.9, total: 58, lista: [] },

  horario: {
    0: [],
    1: [{ abre: '08:00', cierra: '14:00' }, { abre: '16:00', cierra: '21:00' }],
    2: [{ abre: '08:00', cierra: '14:00' }, { abre: '16:00', cierra: '21:00' }],
    3: [{ abre: '08:00', cierra: '14:00' }, { abre: '16:00', cierra: '21:00' }],
    4: [{ abre: '08:00', cierra: '14:00' }, { abre: '16:00', cierra: '21:00' }],
    5: [{ abre: '08:00', cierra: '15:00' }],
    6: [],
  },
  zonaHoraria: 'Europe/Madrid',

  direccion: {
    calle: 'Avinguda de Pius XII, 00',
    barrio: 'Campanar',
    cp: '46015',
    ciudad: 'Valencia',
    provincia: 'Valencia',
    pais: 'ES',
    lat: 39.4795,
    lng: -0.3965,
    comoLlegar: 'Metro Campanar · 5 min',
  },

  contacto: { telefono: '+34 960 00 00 02', whatsapp: '34600000002', email: 'cita@fisioalbereda.es' },

  reservas: { modo: 'enlace', proveedor: 'Doctoralia', enlace: 'https://www.doctoralia.es/' },

  seo: { palabrasClave: ['fisioterapeuta Campanar', 'fisioterapia Valencia', 'fisio deportivo Valencia', 'suelo pélvico Valencia'], rangoPrecio: '€€' },
  credito: { texto: 'Web por Jhondeser', url: '' },
};
