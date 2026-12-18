'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { NEGOCIO } from '@config/negocio';
import { SECTORES } from '@config/sectores';
import Foto from './Foto';
import Icono from './Icono';
import Seccion from './Seccion';

/**
 * Móvil: carrusel deslizable con scroll nativo (imán, inercia, 0 librerías).
 * Escritorio: rejilla. Al tocar una foto: lightbox a pantalla completa con gesto de deslizar.
 */
export default function Galeria({ acentoCursiva }: { acentoCursiva: boolean }) {
  const fotos = NEGOCIO.galeria;
  const dlg = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const inicioX = useRef<number | null>(null);

  const ir = useCallback((d: number) => setI((x) => (x + d + fotos.length) % fotos.length), [fotos.length]);
  const abrir = (n: number) => {
    setI(n);
    dlg.current?.showModal();
  };

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') ir(1);
      if (e.key === 'ArrowLeft') ir(-1);
    };
    el.addEventListener('keydown', tecla);
    return () => el.removeEventListener('keydown', tecla);
  }, [ir]);

  return (
    <Seccion id="trabajos" seccion="galeria" etiqueta={SECTORES[NEGOCIO.sector].trabajos} titulo="Nuestro" acento="trabajo" acentoCursiva={acentoCursiva}
      extra={<p className="md:hidden text-[11px] uppercase tracking-[0.2em] text-texto/45 pb-2 shrink-0">Desliza →</p>}
    >
      <ul className="carrusel gap-3 -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:overflow-visible" aria-label="Galería de trabajos">
        {fotos.map((f, n) => (
          <li key={n} className="w-[78%] sm:w-[46%] md:w-auto">
            <button
              type="button"
              onClick={() => abrir(n)}
              className="relative block w-full aspect-[4/5] overflow-hidden rounded-marca bg-superficie"
              aria-label={`Ampliar: ${f.alt}`}
            >
              <Foto foto={f} semilla={n + 1} sizes="(min-width: 768px) 33vw, 78vw" className="object-cover transition-transform duration-500 hover:scale-[1.03]" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dlg}
        aria-label="Galería ampliada"
        className="m-0 w-screen h-[100dvh] max-w-none max-h-none p-0 border-0 bg-black/95 text-white"
        onClick={(e) => e.target === e.currentTarget && dlg.current?.close()}
      >
        <div
          className="relative w-full h-full flex items-center justify-center touch-pan-y select-none"
          onPointerDown={(e) => (inicioX.current = e.clientX)}
          onPointerUp={(e) => {
            if (inicioX.current === null) return;
            const dx = e.clientX - inicioX.current;
            inicioX.current = null;
            if (Math.abs(dx) > 45) ir(dx < 0 ? 1 : -1);
          }}
        >
          <div className="relative w-full h-[78dvh] max-w-3xl">
            <Foto foto={fotos[i]} semilla={i + 1} sizes="100vw" className="object-contain" />
          </div>
          <p className="absolute bottom-[calc(1.25rem+env(safe-area-inset-bottom))] inset-x-16 text-center text-sm text-white/75 line-clamp-2">
            {fotos[i]?.alt}
          </p>
          <span className="absolute top-4 left-4 text-xs tracking-[0.2em] text-white/70 tabular-nums" aria-live="polite">
            {i + 1} / {fotos.length}
          </span>
          <button type="button" onClick={() => dlg.current?.close()} className="absolute top-2 right-2 w-12 h-12 grid place-items-center" aria-label="Cerrar galería">
            <Icono n="cerrar" className="w-7 h-7" />
          </button>
          <button type="button" onClick={() => ir(-1)} className="absolute left-1 bottom-3 sm:bottom-auto w-12 h-12 grid place-items-center" aria-label="Foto anterior">
            <Icono n="izq" className="w-7 h-7" />
          </button>
          <button type="button" onClick={() => ir(1)} className="absolute right-1 bottom-3 sm:bottom-auto w-12 h-12 grid place-items-center" aria-label="Foto siguiente">
            <Icono n="der" className="w-7 h-7" />
          </button>
        </div>
      </dialog>
    </Seccion>
  );
}
