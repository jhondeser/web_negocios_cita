import { NEGOCIO } from '@config/negocio';
import { SECTORES } from '@config/sectores';
import type { Idioma } from '@config/tipos';
import { tx } from './i18n';

const DIA_SCHEMA = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * Datos estructurados schema.org para SEO local: tipo de negocio exacto (HairSalon, NailSalon…),
 * dirección, coordenadas, horario y catálogo de servicios con precio.
 * Sin aggregateRating a propósito (Google no admite reseñas auto-publicadas por el propio negocio).
 */
export function schemaNegocio(l: Idioma) {
  const n = NEGOCIO;
  const d = n.direccion;
  const redes = [n.contacto.instagram, n.contacto.tiktok, n.contacto.facebook].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': SECTORES[n.sector].schema,
    '@id': `${n.url}/#negocio`,
    name: n.nombre,
    description: tx(n.descripcion, l),
    url: `${n.url}/${l}`,
    inLanguage: l,
    image: `${n.url}/opengraph-image`,
    ...(n.logo && { logo: `${n.url}${n.logo.src}` }),
    telephone: n.contacto.telefono,
    ...(n.contacto.email && { email: n.contacto.email }),
    priceRange: n.seo.rangoPrecio,
    currenciesAccepted: 'EUR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: d.calle,
      postalCode: d.cp,
      addressLocality: d.ciudad,
      addressRegion: d.provincia,
      addressCountry: d.pais,
    },
    geo: { '@type': 'GeoCoordinates', latitude: d.lat, longitude: d.lng },
    hasMap: `https://www.google.com/maps?q=${d.lat},${d.lng}`,
    openingHoursSpecification: Object.entries(n.horario).flatMap(([dia, tramos]) =>
      tramos.map((t) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${DIA_SCHEMA[Number(dia)]}`,
        opens: t.abre,
        closes: t.cierra === '00:00' ? '23:59' : t.cierra,
      }))
    ),
    ...(redes.length && { sameAs: redes }),
    ...(n.reservas.modo === 'enlace' && {
      potentialAction: { '@type': 'ReserveAction', target: n.reservas.enlace },
    }),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: l === 'en' ? 'Services' : 'Servicios',
      itemListElement: n.servicios.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: tx(s.nombre, l), ...(s.descripcion && { description: tx(s.descripcion, l) }) },
        ...(s.precio !== null && {
          priceSpecification: {
            '@type': s.desde ? 'PriceSpecification' : 'UnitPriceSpecification',
            price: s.precio,
            priceCurrency: 'EUR',
            ...(s.desde && { minPrice: s.precio }),
          },
        }),
      })),
    },
  };
}
