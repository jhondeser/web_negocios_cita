# Nivel "Autónomo" (700 €): propuesta del panel de administración

La maqueta navegable está en `/admin` (pantalla de acceso → panel con Servicios, Horario, Galería y Más).
No guarda nada: sirve para enseñarla en la visita y validar el flujo antes de construir el backend.

## 1. La idea clave: separar estructura y contenido

| Lo cambias tú (código, `config/negocio.ts`) | Lo cambia el negocio (panel → base de datos) |
| --- | --- |
| Sector, colores, tipografía, esquinas | Servicios: nombre, precio, duración, visible/oculto, orden |
| Eslogan, textos de portada, SEO | Horario semanal, festivos, **"cerrar hoy"** |
| Estructura y secciones del nivel | Galería: subir, ordenar, borrar, texto alternativo |
| Modo de reserva (WhatsApp / Booksy) | Aviso corto arriba de la web |

El panel **no** deja tocar el diseño. El negocio no puede romper la web, y tú no pierdes el control (ni la excusa para cobrar los cambios gordos).

## 2. Stack propuesto

- **Misma app Next.js**: la ruta `/admin` dentro del proyecto. No hace falta un segundo despliegue.
- **Base de datos: Postgres de Neon desde el Marketplace de Vercel.** "Vercel Postgres" ya no existe: Vercel pasó las bases existentes a Neon en diciembre de 2024, y Postgres ahora se instala desde el Marketplace (las credenciales llegan como variables de entorno). ORM: **Drizzle** (ligero, buen soporte de TypeScript, migraciones simples).
- **Fotos: Vercel Blob** (público). La subida se hace desde el navegador (*client upload* de `@vercel/blob/client`) para no chocar con el límite de cuerpo de las funciones; luego `next/image` genera AVIF/WebP.
- **Autenticación: Auth.js (NextAuth v5) con enlace mágico por email (Resend).** Sin contraseñas: el dueño de una barbería olvida la contraseña y te llama a ti. Los emails autorizados van en una variable de entorno (`ADMIN_EMAILS`). Más adelante se pueden añadir passkeys (Face ID/huella), que es lo más cómodo en el móvil.
- **Validación: Zod** en cada Server Action (precio ≥ 0, horas válidas, máximo de fotos, tamaño y tipo de imagen).

## 3. Modelo de datos (multi-negocio desde el día 1)

```
negocios      (id, slug, dominio, nombre, creado)
usuarios      (id, negocio_id, email, rol)            -- dueño / empleado
contenido     (negocio_id PK, datos JSONB, version, actualizado, actualizado_por)
historial     (id, negocio_id, datos JSONB, creado)   -- últimas 20 versiones → botón "deshacer"
fotos         (id, negocio_id, url, alt, orden)
+ tablas de Auth.js (verification_token, sessions)
```

`datos` tiene la misma forma que `servicios`, `horario`, `cierres` y `aviso` en `config/tipos.ts`, así que los componentes **no cambian**: solo cambia de dónde salen los datos.

## 4. Cómo se lee y se publica

1. La web sigue siendo **estática** (rápida y barata). `getContenido()` lee de la base de datos con caché etiquetada (`'use cache'` + `cacheTag('contenido-<negocio>')`, con `cacheComponents: true` en next.config).
2. Al pulsar "Guardar", la Server Action valida, guarda, añade una copia al historial y llama a `revalidateTag(...)`. La web se actualiza en segundos, sin redesplegar.
3. Si la base de datos está vacía o falla, se usa `config/negocio.ts` como respaldo: la web nunca se queda en blanco.

## 5. Seguridad mínima

- `proxy.ts` protege `/admin/*` y las acciones comprueban la sesión **y** el `negocio_id` (un negocio no puede editar otro).
- Límite de intentos en el envío del enlace mágico (Upstash Ratelimit o una tabla simple).
- `/admin` con `noindex` y fuera del sitemap (ya está en esta plantilla).
- Imágenes: solo `image/*`, como mucho 8 MB, y se quitan los metadatos EXIF (la ubicación GPS de las fotos del móvil).

## 6. Fases y estimación

| Fase | Qué | Horas aprox. |
| --- | --- | --- |
| 1 | Neon + Drizzle + esquema + `getContenido()` con caché y respaldo | 4–6 |
| 2 | Auth.js con enlace mágico + protección de rutas | 3–4 |
| 3 | Servicios y horario (Server Actions + validación + revalidación) | 4–6 |
| 4 | Galería con Blob (subir, ordenar, borrar, alt) | 4–5 |
| 5 | "Cerrar hoy", aviso, historial/deshacer, pruebas en móvil | 3–4 |

Unas 18–25 h la primera vez. Si se hace multi-negocio (punto 7), las siguientes instalaciones son de minutos.

## 7. Lo que conviene decidir antes (crítico)

1. **Vercel Hobby no sirve para clientes.** Según las normas de uso justo de Vercel, el plan Hobby es solo para uso personal no comercial; cualquier uso comercial necesita Pro o Enterprise. Una web de una barbería es uso comercial. Necesitas **Pro (desde 20 $/mes)**, y en una sola cuenta Pro caben todas las webs de tus clientes. Inclúyelo en el precio.
2. **700 € de pago único no cubre costes recurrentes**: hosting, base de datos, email, dominio, parches de seguridad de Next.js y el soporte ("no me llega el enlace"). Mi recomendación: un **mantenimiento mensual** (por ejemplo, 15–25 €/mes) obligatorio en el nivel Autónomo y opcional en los otros. Sin él, cada cliente con panel es una deuda.
3. **Un proyecto por cliente no escala.** Con 10 clientes con panel tendrías 10 despliegues que actualizar uno a uno cada vez que salga un parche de seguridad. A partir del 3.º–5.º cliente compensa una **app multi-negocio**: un solo código y una sola base de datos con `negocio_id`, y `proxy.ts` resuelve el dominio → negocio. Por eso el esquema ya lleva `negocio_id`.
4. **¿De verdad lo usarán?** Muchos negocios cambian precios una o dos veces al año. Lo que más se usa es "cerrar hoy", el horario de festivos y subir fotos. Si el panel hace bien esas tres cosas, ya vale los 700 €. No construyas más hasta que un cliente lo pida.
