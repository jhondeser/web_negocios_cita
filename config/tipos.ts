/**
 * Tipos de la configuración. NO hace falta tocar este archivo para adaptar la web:
 * se edita config/negocio.ts. Si te equivocas en un campo, TypeScript te avisa en el editor.
 */

/** Idiomas disponibles. El primero de `idiomas` en negocio.ts es el principal. */
export type Idioma = 'es' | 'en';

/**
 * Texto traducible: escribe un string (igual en todos los idiomas) o { es: '…', en: '…' }.
 * Si falta `en`, la versión inglesa usa el español: así adaptar una demo sigue siendo rápido.
 */
export type Texto = string | { es: string; en?: string };

export type Sector = 'barberia' | 'peluqueria' | 'unas' | 'estetica' | 'tatuajes' | 'fisio' | 'entrenador';

/** Niveles de producto: cada uno enseña más secciones que el anterior. */
export type Nivel = 'presencia' | 'escaparate' | 'autonomo';

export type Seccion = 'servicios' | 'galeria' | 'equipo' | 'resenas' | 'horario';

/** Tipografías disponibles (están instaladas en el proyecto, no dependen de Google Fonts). */
export type FuenteTitulos = 'instrument-serif' | 'bebas-neue' | 'oswald' | 'playfair' | 'fraunces' | 'inter';
export type FuenteTexto = 'inter' | 'dm-sans' | 'manrope';

/** Foto en /public/negocio. Sin `src` se dibuja un visual generativo con los colores de la marca. */
export type Foto = {
  src?: string;
  alt: Texto;
  /**
   * Qué parte de la foto se ve cuando se recorta (CSS object-position), p. ej. '70% center'.
   * Clave en la portada: una foto horizontal en un móvil vertical solo enseña ~30 % del ancho.
   * Por defecto, el centro.
   */
  posicion?: string;
};

/** Tramo de apertura en hora local, "HH:MM". Cierre "00:00" = medianoche. */
export type Tramo = { abre: string; cierra: string };

export type Servicio = {
  nombre: Texto;
  /** Agrupa los servicios en móvil (Cortes, Barba, Combos…). Opcional. */
  categoria?: Texto;
  /** Una línea como mucho: en móvil se corta a 2 líneas. */
  descripcion?: Texto;
  /** Euros. null = "Consultar". */
  precio: number | null;
  /** Muestra "desde 20 €" (precio variable). */
  desde?: boolean;
  /** Minutos. */
  duracion: number;
  /** Etiqueta "Más pedido". Úsalo en 1–2 servicios como mucho. */
  destacado?: boolean;
  /** Solo modo "enlace": enlace directo a este servicio en Booksy/Treatwell, si existe. */
  enlaceReserva?: string;
};

export type Profesional = {
  nombre: string;
  especialidad: Texto;
  foto?: Foto;
  instagram?: string;
};

export type Resena = {
  autor: string;
  /** 1–5 */
  nota: number;
  texto: string;
  /** "hace 2 semanas", tal cual aparece en Google */
  fecha: string;
};

export type Colores = {
  /** Fondo general */
  fondo: string;
  /** Tarjetas, barra inferior, hoja de reserva */
  superficie: string;
  /** Texto principal (las variantes suaves se calculan solas) */
  texto: string;
  /** Color de marca: botones principales, detalles */
  acento: string;
  /** Texto encima del acento. Debe contrastar ≥ 4.5:1 (en desarrollo se avisa en consola si no). */
  sobreAcento: string;
};

export type Negocio = {
  sector: Sector;

  /**
   * Idiomas de la web. ['es'] = solo español, sin botón. ['es', 'en'] = botón ES | EN y rutas /es y /en.
   * Las reseñas nunca se traducen (son citas reales); el resto de textos de interfaz se traducen solos.
   */
  idiomas: Idioma[];

  /** Nivel contratado (o el que quieres enseñar por defecto en la demo). */
  nivel: Nivel;
  /** Fuerza a quitar una sección aunque el nivel la incluya (p. ej. un negocio sin equipo: equipo: false). */
  secciones?: Partial<Record<Seccion, boolean>>;

  /** Modo demo: muestra el selector de niveles flotante. Ponlo a false al entregar la web. */
  demo: {
    activo: boolean;
    /** Enseña el precio de cada nivel en el selector. Por defecto, no (los precios van en el PDF). */
    mostrarPrecios?: boolean;
  };

  /** Dominio final, sin barra al final. Se usa para SEO, sitemap y la vista previa de WhatsApp. */
  url: string;

  nombre: string;
  /** Si el nombre pasa de ~22 caracteres, versión corta para la cabecera y el monograma ("Hnos. Martínez"). */
  nombreCorto?: string;
  /** Frase del hero: corta, 2–6 palabras. La última parte va en cursiva/acento. */
  eslogan: { linea: Texto; acento: Texto };
  /** 1–2 frases. Aparece bajo el eslogan y es la descripción para Google y WhatsApp. */
  descripcion: Texto;
  /** Logo en /public/negocio (SVG o PNG). Sin logo se genera un monograma con la inicial. */
  logo?: { src: string; ancho: number; alto: number };

  tema: {
    colores: Colores;
    fuentes: { titulos: FuenteTitulos; texto: FuenteTexto };
    /** Esquinas: recto (línea de tus otras plantillas), suave o redondo. */
    esquinas: 'recto' | 'suave' | 'redondo';
    /** Títulos en mayúsculas (queda bien con Bebas/Oswald). */
    titulosMayusculas?: boolean;
  };

  hero: { foto: Foto };

  /** Aviso corto arriba de la web (vacaciones, cambio de horario…). Vacío = sin aviso. */
  aviso?: Texto;

  servicios: Servicio[];
  galeria: Foto[];
  equipo: Profesional[];

  resenas: {
    /**
     * true = reseñas inventadas para la demo: se marca "Reseñas de ejemplo" en pantalla.
     * Con un negocio real usa SUS reseñas de Google (copiadas tal cual) y pon false.
     */
    ejemplo: boolean;
    nota: number;
    total: number;
    /** Enlace a su ficha de Google (botón "Ver todas en Google"). */
    urlGoogle?: string;
    lista: Resena[];
  };

  /** 0 = domingo … 6 = sábado. Lista vacía = cerrado. Admite turno partido. */
  horario: Record<0 | 1 | 2 | 3 | 4 | 5 | 6, Tramo[]>;
  /** Días cerrados puntuales (festivos, vacaciones), formato "AAAA-MM-DD". */
  cierres?: string[];
  zonaHoraria: string;

  direccion: {
    calle: string;
    barrio?: string;
    cp: string;
    ciudad: string;
    provincia: string;
    /** Código ISO del país */
    pais: string;
    /** Coordenadas: clic derecho en Google Maps → copiar. */
    lat: number;
    lng: number;
    /** Indicación breve: "Metro Àngel Guimerà · 3 min a pie" */
    comoLlegar?: Texto;
  };

  contacto: {
    /** Con prefijo, tal como se marca: "+34 960 00 00 00" */
    telefono: string;
    /** Solo dígitos, con prefijo de país y sin +: "34600000000" */
    whatsapp: string;
    email?: string;
    instagram?: string;
    tiktok?: string;
    facebook?: string;
  };

  reservas:
    | {
        /** Sin herramienta: la "reserva" es un WhatsApp prellenado (servicio, día, franja, profesional). */
        modo: 'whatsapp';
      }
    | {
        /** Ya usan Booksy/Treatwell/Fresha… : todos los botones de reservar llevan allí. */
        modo: 'enlace';
        proveedor: string;
        enlace: string;
        /**
         * Abrir dentro de la web en lugar de en otra pestaña. Solo funciona si el proveedor permite
         * incrustarse (muchos lo bloquean): pruébalo antes de enseñarlo.
         */
        incrustar?: boolean;
      };

  seo: {
    palabrasClave: string[];
    /** Palabras clave para la versión inglesa (si `idiomas` incluye 'en'). */
    palabrasClaveEn?: string[];
    rangoPrecio: '€' | '€€' | '€€€';
  };

  /** Pie de página: tu firma (canal de venta). */
  credito?: { texto: string; url: string };
};
