'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { NEGOCIO } from '@config/negocio';
import type { Nivel } from '@config/tipos';
import { NIVELES } from '@/lib/niveles';
import Icono from './Icono';

const CLAVE = 'demo-nivel';

/**
 * Solo en modo demo: cambia de nivel en directo (sin recargar) para enseñar al cliente
 * qué gana con cada paquete. Oculta/enseña secciones con el atributo data-nivel de <body>.
 */
export default function SelectorNivel() {
  const [nivel, setNivel] = useState<Nivel>(NEGOCIO.nivel);
  const [abierto, setAbierto] = useState(false);
  const caja = useRef<HTMLDivElement>(null);

  // Recupera el nivel elegido si vuelves del panel
  useEffect(() => {
    try {
      const guardado = sessionStorage.getItem(CLAVE) as Nivel | null;
      if (guardado && NIVELES.some((n) => n.id === guardado)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- sincroniza con sessionStorage una sola vez
        setNivel(guardado);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => !caja.current?.contains(e.target as Node) && setAbierto(false);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false);
    document.addEventListener('pointerdown', fuera);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', fuera);
      document.removeEventListener('keydown', esc);
    };
  }, [abierto]);

  // El atributo de <body> es lo que oculta/enseña las secciones (ver globals.css)
  useEffect(() => {
    document.body.dataset.nivel = nivel;
  }, [nivel]);

  const elegir = (n: Nivel) => {
    setNivel(n);
    try {
      sessionStorage.setItem(CLAVE, n);
    } catch {}
  };

  const actual = NIVELES.find((n) => n.id === nivel)!;
  return (
    <div ref={caja} className="relative">
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        aria-controls="selector-nivel"
        className="min-h-11 min-w-11 inline-flex items-center justify-center gap-1.5 px-2.5 rounded-marca border border-acento/60 bg-fondo/70 backdrop-blur text-[10px] uppercase tracking-[0.14em] text-acento"
      >
        <Icono n="capas" className="w-4 h-4" />
        <span className="sr-only">Nivel de la demo: </span>
        {/* En móvil solo el icono: el nombre del negocio necesita el sitio. Al abrirlo se ve el nivel. */}
        <span className="max-sm:sr-only">{actual.nombre}</span>
      </button>
      {abierto && (
        <div id="selector-nivel" className="absolute right-0 top-full mt-2 w-[min(19rem,calc(100vw-1.5rem))] bg-superficie border border-texto/15 rounded-marca shadow-2xl p-2">
          <p className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-[0.25em] text-texto/50">Demo · niveles</p>
          <ul>
            {NIVELES.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => elegir(n.id)}
                  aria-pressed={n.id === nivel}
                  className={`w-full min-h-14 text-left px-3 py-2.5 rounded-marca flex items-start gap-3 ${n.id === nivel ? 'bg-acento/15' : ''}`}
                >
                  <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${n.id === nivel ? 'bg-acento' : 'bg-texto/25'}`} aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold">
                      {n.nombre}
                      {NEGOCIO.demo.mostrarPrecios && <span className="ml-2 font-normal text-texto/60">{n.precio}</span>}
                    </span>
                    <span className="block text-xs text-texto/60">{n.incluye}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {nivel === 'autonomo' && (
            <Link href="/admin" className="mt-1 min-h-12 flex items-center justify-between px-3 rounded-marca bg-acento text-sobre-acento text-sm font-semibold">
              Ver el panel del negocio <Icono n="flecha" className="w-4 h-4" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
