import type { Negocio } from '../tipos';

/**
 * Ejemplo: estudio de uñas FICTICIO. Mismo código, solo cambia este objeto.
 * Para probarlo: en config/negocio.ts sustituye todo por
 *   export { NEGOCIO } from './ejemplos/unas';
 */
export const NEGOCIO: Negocio = {
  sector: 'unas',
  idiomas: ['es'],
  nivel: 'presencia',
  demo: { activo: true },
  url: 'https://estudio-lila.vercel.app',

  nombre: 'Estudio Lila',
  eslogan: { linea: 'Uñas que duran,', acento: 'citas que cuadran.' },
  descripcion: 'Estudio de uñas en Ruzafa, Valencia. Semipermanente, gel, nail art y pedicura. Pide tu cita por WhatsApp.',

  tema: {
    colores: { fondo: '#f7f2ef', superficie: '#ffffff', texto: '#2a1f24', acento: '#9b3d63', sobreAcento: '#ffffff' },
    fuentes: { titulos: 'fraunces', texto: 'dm-sans' },
    esquinas: 'redondo',
  },

  hero: { foto: { alt: 'Manicura semipermanente en tono nude con detalle dorado' } },

  servicios: [
    { categoria: 'Manos', nombre: 'Semipermanente', descripcion: 'Limado, cutículas y color.', precio: 20, duracion: 45, destacado: true },
    { categoria: 'Manos', nombre: 'Uñas de gel', descripcion: 'Construcción con tips o molde.', precio: 35, duracion: 90 },
    { categoria: 'Manos', nombre: 'Relleno de gel', precio: 28, duracion: 75 },
    { categoria: 'Manos', nombre: 'Retirada', precio: 8, duracion: 20 },
    { categoria: 'Pies', nombre: 'Pedicura semipermanente', precio: 28, duracion: 60 },
    { categoria: 'Extras', nombre: 'Nail art', descripcion: 'Por uña, según diseño.', precio: 2, desde: true, duracion: 10 },
  ],

  galeria: [
    { alt: 'French moderno en almendra' },
    { alt: 'Baby boomer con brillo' },
    { alt: 'Nail art floral' },
    { alt: 'Pedicura en rojo cereza' },
  ],

  equipo: [
    { nombre: 'Paula', especialidad: 'Gel y nail art' },
    { nombre: 'Irene', especialidad: 'Semipermanente y pedicura' },
  ],

  resenas: {
    ejemplo: true,
    nota: 4.8,
    total: 96,
    lista: [
      { autor: 'Claudia S.', nota: 5, fecha: 'hace 2 semanas', texto: 'Me duran tres semanas perfectas. Paula es una artista.' },
      { autor: 'Nerea L.', nota: 5, fecha: 'hace 1 mes', texto: 'Reservé por WhatsApp en un minuto. Muy limpio y muy agradable.' },
    ],
  },

  horario: {
    0: [],
    1: [],
    2: [{ abre: '10:00', cierra: '20:00' }],
    3: [{ abre: '10:00', cierra: '20:00' }],
    4: [{ abre: '10:00', cierra: '20:00' }],
    5: [{ abre: '10:00', cierra: '20:00' }],
    6: [{ abre: '10:00', cierra: '14:00' }],
  },
  zonaHoraria: 'Europe/Madrid',

  direccion: {
    calle: 'Carrer de Cuba, 00',
    barrio: 'Ruzafa',
    cp: '46006',
    ciudad: 'Valencia',
    provincia: 'Valencia',
    pais: 'ES',
    lat: 39.4627,
    lng: -0.3729,
  },

  contacto: { telefono: '+34 960 00 00 01', whatsapp: '34600000001', instagram: 'https://www.instagram.com/' },

  reservas: { modo: 'whatsapp' },

  seo: { palabrasClave: ['uñas Ruzafa', 'manicura Valencia', 'uñas de gel Valencia', 'semipermanente Valencia'], rangoPrecio: '€€' },
  credito: { texto: 'Web por Jhondeser', url: '' },
};
