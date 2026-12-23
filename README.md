# Web negocios con cita: Next.js 16 + React 19 + Tailwind 4

Plantilla para **barbería, peluquería, uñas, estética, tatuajes, fisio y entrenador personal**.
Sigue la línea de `web_arquitecto`, `fotografo filmaker` y `web_restaurantes`: etiquetas numeradas en mayúsculas, títulos con acento, grano, revelado al hacer scroll y visuales generativos mientras no hay fotos.
La diferencia: está diseñada **primero para el móvil** y **todo sale de un único archivo**.

## Arrancar

```bash
npm install
npm run dev    # http://localhost:3005
```

- `/` es la web.
- `/admin` es la maqueta del panel (nivel Autónomo).

## Adaptarla a un negocio: solo `config/negocio.ts`

| Qué | Campo |
| --- | --- |
| Sector (cambia vocabulario, tipo de schema.org y motivo visual) | `sector` |
| Nivel que se enseña / contratado | `nivel` |
| Quitar una sección concreta | `secciones: { equipo: false }` |
| Modo demo (selector de niveles + `noindex`) | `demo.activo` → **`false` al entregar** |
| Nombre, eslogan, descripción, logo | `nombre`, `eslogan`, `descripcion`, `logo` |
| Colores, tipografía, esquinas | `tema` |
| Servicios con precio y duración | `servicios` |
| Galería, equipo, reseñas | `galeria`, `equipo`, `resenas` |
| Horario, festivos, dirección, coordenadas | `horario`, `cierres`, `direccion` |
| Teléfono, WhatsApp, redes | `contacto` |
| Reservas: WhatsApp prellenado o Booksy/Treatwell | `reservas` |

Para probar los otros sectores, cambia todo el archivo por una línea:

```ts
export { NEGOCIO } from './ejemplos/unas';   // o './ejemplos/fisio'
```

Si te equivocas en un campo, TypeScript te avisa en el editor (los tipos están en `config/tipos.ts`).
Si un color no tiene contraste suficiente, `npm run dev` lo avisa en la consola.

### Idiomas (ES / EN)

- `idiomas: ['es', 'en']` muestra el botón de idioma y genera `/es` y `/en`. Con `['es']` no hay botón y la web solo existe en `/es`.
- `/` redirige al idioma del navegador, como en web_restaurantes. El botón lleva a la misma sección (`#servicios`…) en el otro idioma.
- **Interfaz** (botones, horario, hoja de reserva, mensaje de WhatsApp, días, precios): se traduce sola. Está en `src/lib/textos.ts`.
- **Contenido del negocio**: cualquier texto admite `{ es: '…', en: '…' }`. Si falta `en`, sale el español. Así una demo rápida no obliga a traducir nada.
- **Reseñas**: no se traducen nunca (son citas reales). En inglés se avisa de que están en su idioma original.
- **Panel `/admin`**: solo en español (es para el dueño).
- SEO: `hreflang`, `og:locale`, sitemap con las dos versiones y schema.org con `inLanguage`.

### Fotos de su Instagram

Descárgalas y guárdalas en `public/negocio/` (`hero.jpg`, `g1.jpg`…). Luego escribe `foto: { src: '/negocio/hero.jpg', alt: '…' }`.
**No enlaces el CDN de Instagram**: esas URLs caducan y bloquean las peticiones desde otras webs. Sube los JPG tal cual: `next/image` los convierte a AVIF/WebP y los redimensiona según el móvil.
Mientras un hueco no tenga `src`, se dibuja un visual generativo con el texto del `alt`. Así ves qué foto va en cada sitio.

## Estructura

```
config/
  negocio.ts         ← EL archivo que se edita
  tipos.ts           tipos (validan la config)
  sectores.ts        vocabulario y schema por sector
  ejemplos/          uñas (nivel Presencia), fisio (reserva con enlace, nivel Autónomo)
src/
  app/               layout (tema → variables CSS), page, admin, OG, icon, robots, sitemap
  components/        Hero, Servicios, Galeria, Equipo, Resenas, Horario, Mapa, Pie,
                     BarraInferior, HojaReserva, SelectorNivel, admin/Panel
  lib/               horario (abierto ahora, próximos días), reservas (wa.me), niveles,
                     tema + contraste, fuentes, schema.org, formato
docs/PANEL_ADMIN.md  propuesta técnica del nivel 700 €
```

## Decisiones (y por qué)

- **Mobile first de verdad.** Se ha probado a 360, 390 y 430 px sin desbordes y con todas las zonas táctiles de al menos 44 px. "Reservar cita" queda visible sin hacer scroll en 360×740. Barra inferior fija (Llamar · WhatsApp · **Reservar**), con Reservar a la derecha y más ancho para el pulgar, y respeta la zona segura del iPhone. En móvil no hay menú hamburguesa porque las acciones viven abajo.
- **Nada depende del hover.** Tailwind 4 solo aplica `hover:` en dispositivos con ratón.
- **Tema por variables CSS.** `globals.css` no tiene colores: `@theme inline` lee `--c-*`, que salen de la config. Cambiar de negocio no toca el CSS.
- **Fuentes auto-alojadas desde npm** (`@fontsource`), no desde Google Fonts. El build no necesita red, no hay cookies de terceros y solo se descarga la fuente que se usa. Hay 6 de títulos y 3 de texto; para añadir otra, ver `src/lib/fuentes.ts`.
- **Reservas sin sistema propio.**
  - Opción B (WhatsApp): una hoja inferior con servicio, día (salta cierres y festivos), franja y profesional. Monta un mensaje del tipo *"Hola, soy Ana. Quiero reservar Corte + barba (45 min) el jueves 18/12 por la tarde con Dani. ¿Tenéis hueco?"*.
  - Opción A: todos los botones llevan a su Booksy/Treatwell, con enlace por servicio si existe (`enlaceReserva`).
- **Mapa "fachada".** El iframe de Google Maps pesa mucho y pone cookies de terceros, así que solo se carga al tocarlo. "Cómo llegar" abre Google Maps con la ruta.
- **Niveles en la demo.** Con `demo.activo`, el chip de la cabecera cambia Presencia, Escaparate y Autónomo al instante, sin recargar: ocultan secciones vía `data-nivel` y la numeración 01, 02… se recalcula sola con contadores CSS. En Autónomo aparece "Ver el panel del negocio". Fuera de la demo, las secciones de otros niveles ni se renderizan.
- **SEO local.** schema.org del tipo exacto (`HairSalon`, `NailSalon`, `BeautySalon`, `TattooParlor`, `Physiotherapy`…) con dirección, coordenadas, horario y catálogo de servicios con precio. Incluye metadatos, `geo.*` y una imagen Open Graph generada con los colores de la marca (la tarjeta que se ve al mandar el enlace por WhatsApp). En demo: `noindex`, pero robots.txt permite el rastreo para que WhatsApp pueda leer la vista previa.
- **Accesibilidad.** Contraste comprobado en desarrollo, `alt` obligatorio en el tipo `Foto`, etiquetas en todos los botones de icono, enlace "saltar al contenido", foco visible, zoom permitido, `prefers-reduced-motion` y contenido visible sin JavaScript.
- **Peso.** ≈ 250 KB transferidos en la primera carga (JS de Next/React ≈ 160 KB, fuente ≈ 60 KB), sin dependencias de UI.

## Antes de entregar

1. `demo.activo: false` (quita el selector y activa la indexación).
2. `url` con el dominio real, `nivel` con lo contratado.
3. Reseñas reales y `ejemplo: false`.
4. Coordenadas reales (clic derecho en Google Maps).
5. Si tiene logo: `logo` + `app/icon.png` (sustituye al favicon generado).
6. Comprobar la vista previa del enlace en WhatsApp antes de mandarlo.
