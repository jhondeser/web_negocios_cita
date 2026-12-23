import { NEGOCIO } from '@config/negocio';
import { notFound } from 'next/navigation';
import { esIdioma, sectorTx } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { temaDe } from '@/lib/tema';
import { seRenderiza, NIVEL_MINIMO } from '@/lib/niveles';
import { schemaNegocio } from '@/lib/schema';
import Cabecera from '@/components/Cabecera';
import Hero from '@/components/Hero';
import Servicios from '@/components/Servicios';
import Galeria from '@/components/Galeria';
import Equipo from '@/components/Equipo';
import Resenas from '@/components/Resenas';
import Horario from '@/components/Horario';
import Pie from '@/components/Pie';
import BarraInferior from '@/components/BarraInferior';
import HojaReserva from '@/components/HojaReserva';

/**
 * Orden pensado para móvil: portada → servicios y precios → trabajos → equipo → reseñas → horario/ubicación.
 * Qué secciones salen lo decide el nivel (lib/niveles.ts) y config/negocio.ts.
 */
export default async function Inicio({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: l } = await params;
  if (!esIdioma(l)) notFound();
  const t = textos(l);
  const { acentoCursiva } = temaDe(NEGOCIO);
  const sector = sectorTx(l);
  const demo = NEGOCIO.demo.activo;
  const enlaces = [
    seRenderiza('servicios') && { id: 'servicios', nombre: t.nav.servicios },
    seRenderiza('galeria') && { id: 'trabajos', nombre: sector.trabajos, minNivel: demo ? NIVEL_MINIMO.galeria : undefined },
    seRenderiza('equipo') && { id: 'equipo', nombre: sector.equipo, minNivel: demo ? NIVEL_MINIMO.equipo : undefined },
    seRenderiza('resenas') && { id: 'resenas', nombre: t.nav.resenas, minNivel: demo ? NIVEL_MINIMO.resenas : undefined },
    seRenderiza('horario') && { id: 'horario', nombre: t.nav.horario },
  ].filter(Boolean) as { id: string; nombre: string; minNivel?: string }[];

  return (
    <>
      <a href="#servicios" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] focus:bg-acento focus:text-sobre-acento focus:px-4 focus:py-3">
        {t.saltar}
      </a>
      <Cabecera enlaces={enlaces} />
      <main>
        <Hero acentoCursiva={acentoCursiva} l={l} />
        {seRenderiza('servicios') && <Servicios acentoCursiva={acentoCursiva} l={l} />}
        {seRenderiza('galeria') && <Galeria acentoCursiva={acentoCursiva} />}
        {seRenderiza('equipo') && <Equipo acentoCursiva={acentoCursiva} l={l} />}
        {seRenderiza('resenas') && <Resenas acentoCursiva={acentoCursiva} l={l} />}
        {seRenderiza('horario') && <Horario acentoCursiva={acentoCursiva} />}
      </main>
      <Pie l={l} />
      <BarraInferior l={l} />
      <HojaReserva />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaNegocio(l)) }} />
    </>
  );
}
