'use client';

import { useEffect, useState } from 'react';
import { NEGOCIO } from '@config/negocio';
import { SECTORES } from '@config/sectores';
import Marca from './Marca';
import Icono from './Icono';
import SelectorNivel from './SelectorNivel';
import BotonReservar from './BotonReservar';

/** Cabecera mínima: en móvil no hay menú hamburguesa (las acciones viven en la barra inferior). */
export default function Cabecera({ enlaces }: { enlaces: { id: string; nombre: string; minNivel?: string }[] }) {
  const [solida, setSolida] = useState(false);
  useEffect(() => {
    const f = () => setSolida(window.scrollY > 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        solida ? 'bg-fondo/92 backdrop-blur-md border-b border-texto/10' : 'bg-gradient-to-b from-fondo/70 to-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 grid grid-cols-[minmax(0,1fr)_auto] xl:grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 xl:gap-6">
        <a href="#inicio" className="min-h-11 flex items-center min-w-0 xl:shrink-0" aria-label={`${NEGOCIO.nombre}, ir al inicio`}>
          <Marca />
        </a>

        <nav className="hidden xl:flex items-center justify-center gap-5 min-w-0" aria-label="Secciones">
          {enlaces.map((e) => (
            <a key={e.id} href={`#${e.id}`} data-min-nivel={e.minNivel} className="whitespace-nowrap text-xs uppercase tracking-[0.15em] text-texto/70 hover:text-texto transition-colors">
              {e.nombre}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {NEGOCIO.demo.activo && <SelectorNivel />}
          {NEGOCIO.contacto.instagram && !NEGOCIO.demo.activo && (
            <a
              href={NEGOCIO.contacto.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 grid place-items-center text-texto/80 lg:hidden"
              aria-label={`Instagram de ${NEGOCIO.nombre}`}
            >
              <Icono n="instagram" className="w-[22px] h-[22px]" />
            </a>
          )}
          <BotonReservar className="hidden lg:inline-flex min-h-11 items-center px-5 whitespace-nowrap rounded-marca bg-acento text-sobre-acento text-xs font-semibold uppercase tracking-[0.18em] hover:brightness-110">
            {SECTORES[NEGOCIO.sector].reservar}
          </BotonReservar>
        </div>
      </div>
    </header>
  );
}
