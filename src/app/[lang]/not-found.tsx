'use client';

import Link from 'next/link';
import { textos } from '@/lib/textos';
import { useIdioma } from '@/lib/useIdioma';

export default function NoEncontrado() {
  const l = useIdioma();
  const t = textos(l).noEncontrado;
  return (
    <main className="min-h-[80svh] grid place-items-center px-6 text-center">
      <div>
        <p className="etiqueta mb-3">404</p>
        <h1 className="titulo text-6xl">{t.titulo}</h1>
        <Link href={`/${l}`} className="mt-8 min-h-12 inline-flex items-center px-6 rounded-marca bg-acento text-sobre-acento text-xs font-semibold uppercase tracking-[0.18em]">
          {t.volver}
        </Link>
      </div>
    </main>
  );
}
