import { NEGOCIO } from '@config/negocio';
import { SECTORES } from '@config/sectores';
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
export default function Inicio() {
  const { acentoCursiva } = temaDe(NEGOCIO);
  const sector = SECTORES[NEGOCIO.sector];
  const demo = NEGOCIO.demo.activo;
  const enlaces = [
    seRenderiza('servicios') && { id: 'servicios', nombre: 'Servicios' },
    seRenderiza('galeria') && { id: 'trabajos', nombre: sector.trabajos, minNivel: demo ? NIVEL_MINIMO.galeria : undefined },
    seRenderiza('equipo') && { id: 'equipo', nombre: sector.equipo, minNivel: demo ? NIVEL_MINIMO.equipo : undefined },
    seRenderiza('resenas') && { id: 'resenas', nombre: 'Reseñas', minNivel: demo ? NIVEL_MINIMO.resenas : undefined },
    seRenderiza('horario') && { id: 'horario', nombre: 'Horario' },
  ].filter(Boolean) as { id: string; nombre: string; minNivel?: string }[];

  return (
    <>
      <a href="#servicios" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] focus:bg-acento focus:text-sobre-acento focus:px-4 focus:py-3">
        Saltar al contenido
      </a>
      <Cabecera enlaces={enlaces} />
      <main>
        <Hero acentoCursiva={acentoCursiva} />
        {seRenderiza('servicios') && <Servicios acentoCursiva={acentoCursiva} />}
        {seRenderiza('galeria') && <Galeria acentoCursiva={acentoCursiva} />}
        {seRenderiza('equipo') && <Equipo acentoCursiva={acentoCursiva} />}
        {seRenderiza('resenas') && <Resenas acentoCursiva={acentoCursiva} />}
        {seRenderiza('horario') && <Horario acentoCursiva={acentoCursiva} />}
      </main>
      <Pie />
      <BarraInferior />
      <HojaReserva />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaNegocio()) }} />
    </>
  );
}
