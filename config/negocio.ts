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
  // Benimaclet está junto a las universidades: muchos Erasmus. ['es'] = solo español, sin botón.
  idiomas: ['es', 'en'],
  nivel: 'escaparate',
  secciones: {
    // equipo: false,   // descomenta para quitar una sección aunque el nivel la incluya
  },
  demo: { activo: true, mostrarPrecios: false },

  url: 'https://navaja-club.vercel.app',

  nombre: 'Navaja Club',
  eslogan: {
    linea: { es: 'Corte limpio,', en: 'Sharp cuts,' },
    acento: { es: 'barba en su sitio.', en: 'beards on point.' },
  },
  descripcion: {
    es: 'Barbería en Benimaclet, Valencia. Degradados, cortes clásicos y afeitado a navaja con toalla caliente. Reserva tu cita en un minuto.',
    en: 'Barbershop in Benimaclet, Valencia. Fades, classic cuts and hot-towel straight-razor shaves. Book your appointment in a minute.',
  },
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
      alt: { es: 'Barbero haciendo un degradado con máquina en el sillón de Navaja Club', en: 'Barber doing a clipper fade in the chair at Navaja Club' },
      // En móvil solo se ve una franja vertical: 68 % deja dentro al barbero y la nuca del cliente
      posicion: '78% center',
    },
  },

  aviso: '', // p. ej. { es: 'Del 24 al 26 de diciembre solo por la mañana', en: '24–26 December: mornings only' }

  // Textos traducibles: string (igual en todos los idiomas) o { es, en }. Sin `en`, se usa el español.
  servicios: [
    { categoria: { es: 'Cortes', en: 'Haircuts' }, nombre: { es: 'Corte de pelo', en: 'Haircut' }, descripcion: { es: 'Tijera o máquina, lavado y peinado.', en: 'Scissors or clippers, wash and style.' }, precio: 16, duracion: 30 },
    { categoria: { es: 'Cortes', en: 'Haircuts' }, nombre: { es: 'Degradado / skin fade', en: 'Skin fade' }, descripcion: { es: 'Fade a cero con acabado a navaja.', en: 'Fade down to the skin, razor finish.' }, precio: 18, duracion: 40 },
    { categoria: { es: 'Cortes', en: 'Haircuts' }, nombre: { es: 'Corte infantil', en: "Kids' haircut" }, descripcion: { es: 'Hasta 12 años.', en: 'Up to 12 years old.' }, precio: 13, duracion: 25 },
    { categoria: { es: 'Cortes', en: 'Haircuts' }, nombre: { es: 'Rapado', en: 'Buzz cut' }, descripcion: { es: 'Un solo número a máquina.', en: 'One clipper guard all over.' }, precio: 11, duracion: 20 },
    { categoria: { es: 'Barba', en: 'Beard' }, nombre: { es: 'Arreglo de barba', en: 'Beard trim' }, descripcion: { es: 'Perfilado y contornos a navaja.', en: 'Shaped and lined up with a razor.' }, precio: 12, duracion: 20 },
    { categoria: { es: 'Barba', en: 'Beard' }, nombre: { es: 'Afeitado clásico', en: 'Classic shave' }, descripcion: { es: 'Toalla caliente, navaja y aftershave.', en: 'Hot towel, straight razor and aftershave.' }, precio: 18, duracion: 30 },
    { categoria: { es: 'Combos', en: 'Combos' }, nombre: { es: 'Corte + barba', en: 'Haircut + beard' }, descripcion: { es: 'El más pedido: todo en una visita.', en: 'Our favourite: everything in one visit.' }, precio: 24, duracion: 45, destacado: true },
    { categoria: { es: 'Combos', en: 'Combos' }, nombre: { es: 'Padre e hijo', en: 'Father & son' }, descripcion: { es: 'Dos cortes seguidos.', en: 'Two haircuts back to back.' }, precio: 27, duracion: 55 },
    { categoria: 'Extras', nombre: { es: 'Diseño / dibujo', en: 'Hair design' }, descripcion: { es: 'Líneas y dibujos a máquina.', en: 'Lines and patterns with clippers.' }, precio: 5, desde: true, duracion: 10 },
    { categoria: 'Extras', nombre: { es: 'Color de barba', en: 'Beard colour' }, precio: 15, duracion: 20 },
  ],

  galeria: [
    { alt: { es: 'Degradado medio con raya marcada', en: 'Mid fade with a hard part' } },
    { alt: { es: 'Barba perfilada a navaja', en: 'Razor-lined beard' } },
    { alt: { es: 'Corte clásico con tijera y peinado hacia atrás', en: 'Classic scissor cut, slicked back' } },
    { alt: { es: 'Skin fade con diseño lateral', en: 'Skin fade with a side design' } },
    { alt: { es: 'Afeitado con toalla caliente', en: 'Hot towel shave' } },
    { alt: { es: 'El local: tres sillones y espejo de época', en: 'The shop: three chairs and a vintage mirror' } },
  ],

  equipo: [
    { nombre: 'Dani', especialidad: { es: 'Degradados y skin fade', en: 'Fades and skin fades' }, foto: { alt: { es: 'Retrato de Dani, barbero', en: 'Portrait of Dani, barber' } } },
    { nombre: 'Lucía', especialidad: { es: 'Tijera y cortes clásicos', en: 'Scissor work and classic cuts' }, foto: { alt: { es: 'Retrato de Lucía, barbera', en: 'Portrait of Lucía, barber' } } },
    { nombre: 'Omar', especialidad: { es: 'Barba y afeitado a navaja', en: 'Beards and straight-razor shaves' }, foto: { alt: { es: 'Retrato de Omar, barbero', en: 'Portrait of Omar, barber' } } },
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
    comoLlegar: { es: 'Metro Benimaclet · 4 min a pie', en: 'Benimaclet metro · 4 min walk' },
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
    palabrasClaveEn: ['barber Valencia', 'barbershop Benimaclet', 'skin fade Valencia', 'beard trim Valencia'],
    rangoPrecio: '€',
  },

  credito: { texto: 'Web por Jhondeser', url: '' },
};
