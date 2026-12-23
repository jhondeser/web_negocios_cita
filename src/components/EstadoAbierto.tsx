'use client';

import { useSyncExternalStore } from 'react';
import { estadoAbierto } from '@/lib/horario';
import { useIdioma } from '@/lib/useIdioma';

// Se recalcula cada 30 s. En el servidor no se pinta (su hora no es la del negocio ni la del cliente).
const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 30_000);
  return () => window.clearInterval(id);
};
const snapshot = (l: ReturnType<typeof useIdioma>) => () => {
  const e = estadoAbierto(l);
  return `${e.abierto ? 1 : 0}|${e.texto}`;
};

/** "● Abierto hasta las 20:30" en directo, con la hora de Valencia. */
export default function EstadoAbierto({ className = '', grande = false }: { className?: string; grande?: boolean }) {
  const l = useIdioma();
  const snap = useSyncExternalStore(subscribe, snapshot(l), () => '');
  if (!snap) return <span className={`inline-block h-5 ${className}`} aria-hidden="true" />;
  const [abierto, texto] = snap.split('|');
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} role="status">
      <span
        className={`${grande ? 'w-2.5 h-2.5' : 'w-2 h-2'} rounded-full shrink-0 ${abierto === '1' ? 'bg-emerald-400 animate-pulse-dot' : 'bg-red-400'}`}
        aria-hidden="true"
      />
      {texto}
    </span>
  );
}
