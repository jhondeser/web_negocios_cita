import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { NEGOCIO } from '@config/negocio';
import { BILINGUE, IDIOMAS, IDIOMA_PRINCIPAL, esIdioma, ogLocale, sectorTx, tx } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import Documento from '@/components/Documento';
import '../globals.css';

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

/** Una versión estática por idioma de negocio.ts; cualquier otro prefijo da 404. */
export function generateStaticParams() {
  return IDIOMAS.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!esIdioma(lang)) return {};
  const n = NEGOCIO;
  const d = n.direccion;
  const titulo = textos(lang).meta.titulo(n.nombre, sectorTx(lang).etiqueta, d.barrio ? `${d.barrio}, ${d.ciudad}` : d.ciudad);
  const descripcion = tx(n.descripcion, lang);
  return {
    metadataBase: new URL(n.url),
    title: { default: titulo, template: `%s | ${n.nombre}` },
    description: descripcion,
    keywords: lang === 'en' && n.seo.palabrasClaveEn ? n.seo.palabrasClaveEn : n.seo.palabrasClave,
    // hreflang: Google sabe que /es y /en son la misma web en dos idiomas
    alternates: {
      canonical: `/${lang}`,
      ...(BILINGUE && {
        languages: { ...Object.fromEntries(IDIOMAS.map((x) => [x, `/${x}`])), 'x-default': `/${IDIOMA_PRINCIPAL}` },
      }),
    },
    // Open Graph: la tarjeta que aparece al mandar el enlace por WhatsApp (imagen en opengraph-image.tsx)
    openGraph: {
      type: 'website',
      locale: ogLocale[lang],
      alternateLocale: IDIOMAS.filter((x) => x !== lang).map((x) => ogLocale[x]),
      url: `${n.url}/${lang}`,
      siteName: n.nombre,
      title: titulo,
      description: descripcion,
    },
    twitter: { card: 'summary_large_image', title: titulo, description: descripcion },
    robots: { index: !n.demo.activo, follow: !n.demo.activo },
    formatDetection: { telephone: false },
    other: {
      'geo.region': `${d.pais}-V`,
      'geo.placename': d.ciudad,
      'geo.position': `${d.lat};${d.lng}`,
    },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5, // nunca bloquear el zoom (accesibilidad)
  viewportFit: 'cover', // para usar env(safe-area-inset-*) en iPhone
  themeColor: NEGOCIO.tema.colores.fondo,
};

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!esIdioma(lang)) notFound();
  return <Documento l={lang}>{children}</Documento>;
}
