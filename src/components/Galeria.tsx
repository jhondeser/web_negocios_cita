'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { NEGOCIO } from '@config/negocio';
import { sectorTx, tx } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { useIdioma } from '@/lib/useIdioma';
import Foto from './Foto';
import Icono from './Icono';
import Seccion from './Seccion';

/**
 * Móvil: carrusel deslizable con scroll nativo (imán, inercia, 0 librerías).
 * Escritorio: rejilla. Al tocar una foto: lightbox a pantalla completa con gesto de deslizar.
 */
export default function Galeria({ acentoCursiva }: { acentoCursiva: boolean }) {
  const l = useIdioma();
  const t = textos(l).galeria;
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
    <Seccion id="trabajos" seccion="galeria" etiqueta={sectorTx(l).trabajos} titulo={t.titulo} acento={t.acento} acentoCursiva={acentoCursiva}
      extra={<p className="md:hidden text-[11px] uppercase tracking-[0.2em] text-texto/45 pb-2 shrink-0">{t.desliza}</p>}
    >
      <ul className="carrusel gap-3 -mx-5 px-5 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:overflow-visible" aria-label={t.lista}>
        {fotos.map((f, n) => (
          <li key={n} className="w-[78%] sm:w-[46%] md:w-auto">
            <button
              type="button"
              onClick={() => abrir(n)}
              className="relative block w-full aspect-[4/5] overflow-hidden rounded-marca bg-superficie"
              aria-label={t.ampliar(tx(f.alt, l))}
            >
              <Foto foto={f} l={l} semilla={n + 1} sizes="(min-width: 768px) 33vw, 78vw" className="object-cover transition-transform duration-500 hover:scale-[1.03]" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dlg}
        aria-label={t.ampliada}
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
            <Foto foto={fotos[i]} l={l} semilla={i + 1} sizes="100vw" className="object-contain" />
          </div>
          <p className="absolute bottom-[calc(1.25rem+env(safe-area-inset-bottom))] inset-x-16 text-center text-sm text-white/75 line-clamp-2">
            {fotos[i] ? tx(fotos[i].alt, l) : ''}
          </p>
          <span className="absolute top-4 left-4 text-xs tracking-[0.2em] text-white/70 tabular-nums" aria-live="polite">
            {i + 1} / {fotos.length}
          </span>
          <button type="button" onClick={() => dlg.current?.close()} className="absolute top-2 right-2 w-12 h-12 grid place-items-center" aria-label={t.cerrar}>
            <Icono n="cerrar" className="w-7 h-7" />
          </button>
          <button type="button" onClick={() => ir(-1)} className="absolute left-1 bottom-3 sm:bottom-auto w-12 h-12 grid place-items-center" aria-label={t.anterior}>
            <Icono n="izq" className="w-7 h-7" />
          </button>
          <button type="button" onClick={() => ir(1)} className="absolute right-1 bottom-3 sm:bottom-auto w-12 h-12 grid place-items-center" aria-label={t.siguiente}>
            <Icono n="der" className="w-7 h-7" />
          </button>
        </div>
      </dialog>
    </Seccion>
  );
}
