import type { Negocio } from './tipos';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EL ÚNICO ARCHIVO QUE HAY QUE TOCAR PARA ADAPTAR LA WEB A UN NEGOCIO.
 *  Contenido, estilo, sector, nivel y reservas salen de aquí.
 *
 *  Flujo antes de una visita (≈20 min):
 *   1. sector, nombre, eslogan, descripción
 *   2. colores (cuentagotas sobre su logo/Instagram) y fuentes
 *   3. fotos de su Instagram → /public/negocio/ (descargadas, nunca enlazadas al CDN de Instagram)
 *   4. servicios y precios (de su Booksy, su cartel o su Google)
 *   5. horario, dirección + coordenadas, teléfono y WhatsApp
 *   6. reseñas: copia 3–5 reales de su Google y pon ejemplo: false
 *
 *  Ejemplos completos de otros sectores en config/ejemplos/ (uñas, fisio).
 * ─────────────────────────────────────────────────────────────────────────────
 *  Datos de ejemplo: barbería FICTICIA de Valencia.
 */
export const NEGOCIO: Negocio = {
  sector: 'barberia',
  nivel: 'escaparate',
  secciones: {
    // equipo: false,   // descomenta para quitar una sección aunque el nivel la incluya
  },
  demo: { activo: true, mostrarPrecios: false },

  url: 'https://navaja-club.vercel.app',

  nombre: 'Navaja Club',
  eslogan: { linea: 'Corte limpio,', acento: 'barba en su sitio.' },
  descripcion:
    'Barbería en Benimaclet, Valencia. Degradados, cortes clásicos y afeitado a navaja con toalla caliente. Reserva tu cita en un minuto.',
  // logo: { src: '/negocio/logo.svg', ancho: 120, alto: 40 },

  tema: {
    colores: {
      fondo: '#111214',
      superficie: '#1b1c20',
      texto: '#f2eee7',
      acento: '#c9a46b',
      sobreAcento: '#111214',
    },
    fuentes: { titulos: 'bebas-neue', texto: 'inter' },
    esquinas: 'recto',
    titulosMayusculas: true,
  },

  hero: {
    foto: {
      src: '/negocio/hero.jpg',
      alt: 'Barbero haciendo un degradado con máquina en el sillón de Navaja Club',
      // En móvil solo se ve una franja vertical: 68 % deja dentro al barbero y la nuca del cliente
      posicion: '78% center',
    },
  },

  aviso: '', // p. ej. 'Del 24 al 26 de diciembre abrimos solo por la mañana'

  servicios: [
    { categoria: 'Cortes', nombre: 'Corte de pelo', descripcion: 'Tijera o máquina, lavado y peinado.', precio: 16, duracion: 30 },
    { categoria: 'Cortes', nombre: 'Degradado / skin fade', descripcion: 'Fade a cero con acabado a navaja.', precio: 18, duracion: 40 },
    { categoria: 'Cortes', nombre: 'Corte infantil', descripcion: 'Hasta 12 años.', precio: 13, duracion: 25 },
    { categoria: 'Cortes', nombre: 'Rapado', descripcion: 'Un solo número a máquina.', precio: 11, duracion: 20 },
    { categoria: 'Barba', nombre: 'Arreglo de barba', descripcion: 'Perfilado y contornos a navaja.', precio: 12, duracion: 20 },
    { categoria: 'Barba', nombre: 'Afeitado clásico', descripcion: 'Toalla caliente, navaja y aftershave.', precio: 18, duracion: 30 },
    { categoria: 'Combos', nombre: 'Corte + barba', descripcion: 'El más pedido: todo en una visita.', precio: 24, duracion: 45, destacado: true },
    { categoria: 'Combos', nombre: 'Padre e hijo', descripcion: 'Dos cortes seguidos.', precio: 27, duracion: 55 },
    { categoria: 'Extras', nombre: 'Diseño / dibujo', descripcion: 'Líneas y dibujos a máquina.', precio: 5, desde: true, duracion: 10 },
    { categoria: 'Extras', nombre: 'Color de barba', precio: 15, duracion: 20 },
  ],

  galeria: [
    { alt: 'Degradado medio con raya marcada' },
    { alt: 'Barba perfilada a navaja' },
    { alt: 'Corte clásico con tijera y peinado hacia atrás' },
    { alt: 'Skin fade con diseño lateral' },
    { alt: 'Afeitado con toalla caliente' },
    { alt: 'El local: tres sillones y espejo de época' },
  ],

  equipo: [
    { nombre: 'Dani', especialidad: 'Degradados y skin fade', foto: { alt: 'Retrato de Dani, barbero' } },
    { nombre: 'Lucía', especialidad: 'Tijera y cortes clásicos', foto: { alt: 'Retrato de Lucía, barbera' } },
    { nombre: 'Omar', especialidad: 'Barba y afeitado a navaja', foto: { alt: 'Retrato de Omar, barbero' } },
  ],

  resenas: {
    ejemplo: true,
    nota: 4.9,
    total: 213,
    urlGoogle: 'https://www.google.com/maps',
    lista: [
      { autor: 'Javier M.', nota: 5, fecha: 'hace 1 semana', texto: 'Dani clava los degradados. Reservé por WhatsApp a las 10 y a las 12 estaba sentado.' },
      { autor: 'Sergio P.', nota: 5, fecha: 'hace 3 semanas', texto: 'El afeitado con toalla caliente es otra liga. Trato de diez y sin esperas.' },
      { autor: 'Marta R.', nota: 5, fecha: 'hace 1 mes', texto: 'Llevo a mi hijo de 7 años y sale encantado. Paciencia infinita.' },
      { autor: 'Alejandro G.', nota: 4, fecha: 'hace 2 meses', texto: 'Muy buen corte y buen ambiente. Los sábados se llena, mejor reservar.' },
    ],
  },

  horario: {
    0: [],
    1: [{ abre: '10:00', cierra: '14:00' }, { abre: '16:00', cierra: '20:00' }],
    2: [{ abre: '09:30', cierra: '20:30' }],
    3: [{ abre: '09:30', cierra: '20:30' }],
    4: [{ abre: '09:30', cierra: '20:30' }],
    5: [{ abre: '09:30', cierra: '20:30' }],
    6: [{ abre: '09:00', cierra: '14:00' }],
  },
  cierres: ['2026-12-25', '2027-01-01', '2027-01-06', '2027-03-19'],
  zonaHoraria: 'Europe/Madrid',

  direccion: {
    calle: 'Carrer de Benimaclet, 00',
    barrio: 'Benimaclet',
    cp: '46020',
    ciudad: 'Valencia',
    provincia: 'Valencia',
    pais: 'ES',
    lat: 39.4857,
    lng: -0.3601,
    comoLlegar: 'Metro Benimaclet · 4 min a pie',
  },

  contacto: {
    telefono: '+34 960 00 00 00',
    whatsapp: '34600000000',
    email: 'hola@navajaclub.es',
    instagram: 'https://www.instagram.com/',
    tiktok: 'https://www.tiktok.com/',
  },

  // Opción B (no usan ninguna herramienta): WhatsApp prellenado
  reservas: { modo: 'whatsapp' },
  // Opción A (ya usan una): todos los "Reservar" van allí
  // reservas: { modo: 'enlace', proveedor: 'Booksy', enlace: 'https://booksy.com/es-es/…', incrustar: false },

  seo: {
    palabrasClave: [
      'barbería Benimaclet',
      'barbería Valencia',
      'degradado Valencia',
      'skin fade Valencia',
      'afeitado navaja Valencia',
      'arreglo de barba Valencia',
    ],
    rangoPrecio: '€',
  },

  credito: { texto: 'Web por Jhondeser', url: '' },
};
