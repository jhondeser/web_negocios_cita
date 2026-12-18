import type { Metadata, Viewport } from 'next';
import { NEGOCIO } from '@config/negocio';
import { SECTORES } from '@config/sectores';
import { temaDe } from '@/lib/tema';
import './globals.css';

const n = NEGOCIO;
const sector = SECTORES[n.sector];
const titulo = `${n.nombre} · ${sector.etiqueta} en ${n.direccion.barrio ? `${n.direccion.barrio}, ` : ''}${n.direccion.ciudad}`;

export const metadata: Metadata = {
  metadataBase: new URL(n.url),
  title: { default: titulo, template: `%s | ${n.nombre}` },
  description: n.descripcion,
  keywords: n.seo.palabrasClave,
  alternates: { canonical: '/' },
  // Open Graph: la tarjeta que aparece al mandar el enlace por WhatsApp (imagen en opengraph-image.tsx)
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: n.url,
    siteName: n.nombre,
    title: titulo,
    description: n.descripcion,
  },
  twitter: { card: 'summary_large_image', title: titulo, description: n.descripcion },
  robots: { index: !n.demo.activo, follow: !n.demo.activo },
  formatDetection: { telephone: false },
  other: {
    'geo.region': `${n.direccion.pais}-V`,
    'geo.placename': n.direccion.ciudad,
    'geo.position': `${n.direccion.lat};${n.direccion.lng}`,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5, // nunca bloquear el zoom (accesibilidad)
  viewportFit: 'cover', // para usar env(safe-area-inset-*) en iPhone
  themeColor: n.tema.colores.fondo,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const tema = temaDe(n);
  return (
    <html lang="es" className={tema.className} style={tema.style}>
      <body className="font-sans grain" data-nivel={n.nivel}>
        {/* Sin JavaScript, el contenido no debe quedarse invisible esperando el revelado */}
        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
