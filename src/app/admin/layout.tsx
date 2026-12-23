import type { Metadata, Viewport } from 'next';
import { NEGOCIO } from '@config/negocio';
import Documento from '@/components/Documento';
import '../globals.css';

export const metadata: Metadata = { metadataBase: new URL(NEGOCIO.url) };

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: NEGOCIO.tema.colores.fondo,
};

/** El panel es para el dueño del negocio: siempre en el idioma principal (español). */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <Documento l="es">{children}</Documento>;
}
