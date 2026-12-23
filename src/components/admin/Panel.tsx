'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NEGOCIO } from '@config/negocio';
import type { Servicio, Tramo } from '@config/tipos';
import { SEMANA } from '@/lib/horario';
import { tx } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { duracion } from '@/lib/formato';
import Icono from '../Icono';
import Generativo from '../Generativo';
import EstadoAbierto from '../EstadoAbierto';

/** En la maqueta se edita solo el español (idioma del dueño) */
type ServicioPanel = Omit<Servicio, 'nombre'> & { nombre: string; visible: boolean };
const DIAS = textos('es').horario.dias;

type Pestana = 'servicios' | 'horario' | 'galeria' | 'mas';
type FotoPanel = { id: number; alt: string; url?: string };

const campo = 'w-full min-w-0 min-h-12 px-3 bg-fondo border border-texto/20 rounded-marca text-base';
const etq = 'block text-[11px] uppercase tracking-[0.2em] text-texto/55 mb-1.5';

/** Maqueta del panel: todo en memoria, mobile first, pensado para usarse con una mano en el local. */
export default function Panel() {
  const [dentro, setDentro] = useState(false);
  const [pestana, setPestana] = useState<Pestana>('servicios');
  const [servicios, setServicios] = useState<ServicioPanel[]>(() => NEGOCIO.servicios.map((s) => ({ ...s, nombre: tx(s.nombre, 'es'), visible: true })));
  const [horario, setHorario] = useState<Record<number, Tramo[]>>(() => ({ ...NEGOCIO.horario }));
  const [cierres, setCierres] = useState<string[]>(() => [...(NEGOCIO.cierres ?? [])]);
  const [fotos, setFotos] = useState<FotoPanel[]>(() => NEGOCIO.galeria.map((f, i) => ({ id: i, alt: tx(f.alt, 'es'), url: f.src })));
  const [aviso, setAviso] = useState('');
  const [cerradoHoy, setCerradoHoy] = useState(false);
  const [cambios, setCambios] = useState(false);
  const [toast, setToast] = useState('');
  const [confirmar, setConfirmar] = useState<number | null>(null);
  const [borrado, setBorrado] = useState<{ servicio: ServicioPanel; indice: number } | null>(null);

  const marcar = () => setCambios(true);
  const eliminar = (i: number) => {
    setBorrado({ servicio: servicios[i], indice: i });
    setServicios((l) => l.filter((_, j) => j !== i));
    setConfirmar(null);
    marcar();
  };
  const deshacer = () => {
    if (!borrado) return;
    setServicios((l) => [...l.slice(0, borrado.indice), borrado.servicio, ...l.slice(borrado.indice)]);
    setBorrado(null);
  };

  const guardar = () => {
    setBorrado(null);
    setCambios(false);
    setToast('Guardado. La web se actualiza en segundos. (Demo: no se guarda de verdad)');
    window.setTimeout(() => setToast(''), 3200);
  };

  if (!dentro) return <Acceso onEntrar={() => setDentro(true)} />;

  return (
    <div className="min-h-[100svh] pb-[calc(9rem+env(safe-area-inset-bottom))] lg:pb-28">
      <header className="sticky top-0 z-30 bg-fondo/95 backdrop-blur border-b border-texto/10">
        <div className="max-w-xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.25em] text-acento">Panel · demo</p>
            <p className="font-semibold truncate">{NEGOCIO.nombre}</p>
          </div>
          <Link href="/" className="min-h-11 inline-flex items-center gap-1.5 px-3 rounded-marca border border-texto/20 text-xs uppercase tracking-[0.15em]">
            Ver web <Icono n="flecha" className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 pt-5">
        {/* Acción más frecuente arriba: cerrar hoy */}
        <div className="bg-superficie rounded-marca p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            {cerradoHoy ? <p className="text-sm font-medium text-red-300">Cerrado hoy (aviso visible en la web)</p> : <EstadoAbierto className="text-sm font-medium" />}
            <p className="text-xs text-texto/55 mt-0.5">Imprevisto, enfermedad, puente…</p>
          </div>
          <Interruptor activo={cerradoHoy} onChange={(v) => (setCerradoHoy(v), marcar())} etiqueta="Cerrar hoy" />
        </div>

        {pestana === 'servicios' && (
          <section aria-labelledby="t-serv" className="mt-6">
            <Titulo id="t-serv" texto="Servicios y precios" />
            <p className="-mt-2 mb-4 text-xs text-texto/55">El interruptor oculta un servicio sin borrarlo (p. ej. si este mes no lo ofreces). Eliminar lo quita de la lista.</p>
            <ul className="space-y-3">
              {servicios.map((s, i) => (
                <li key={i} className={`bg-superficie rounded-marca p-4 ${s.visible ? '' : 'opacity-50'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <input
                      value={s.nombre}
                      onChange={(e) => (setServicios((l) => l.map((x, j) => (j === i ? { ...x, nombre: e.target.value } : x))), marcar())}
                      aria-label="Nombre del servicio"
                      className="min-w-0 flex-1 min-h-11 bg-transparent font-medium text-[17px] border-b border-transparent focus:border-acento outline-none"
                    />
                    <Interruptor
                      activo={s.visible}
                      onChange={(v) => (setServicios((l) => l.map((x, j) => (j === i ? { ...x, visible: v } : x))), marcar())}
                      etiqueta={`Mostrar ${s.nombre}`}
                      oculta
                    />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <label>
                      <span className={etq}>Precio (€)</span>
                      <input
                        inputMode="decimal"
                        value={s.precio ?? ''}
                        onChange={(e) => {
                          const v = e.target.value.replace(',', '.');
                          setServicios((l) => l.map((x, j) => (j === i ? { ...x, precio: v === '' ? null : Number(v) || 0 } : x)));
                          marcar();
                        }}
                        className={`${campo} tabular-nums`}
                      />
                    </label>
                    <label>
                      <span className={etq}>Duración</span>
                      <select
                        value={s.duracion}
                        onChange={(e) => (setServicios((l) => l.map((x, j) => (j === i ? { ...x, duracion: Number(e.target.value) } : x))), marcar())}
                        className={campo}
                      >
                        {[10, 15, 20, 25, 30, 40, 45, 55, 60, 75, 90, 120].map((m) => (
                          <option key={m} value={m}>
                            {duracion(m)}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  {confirmar === i ? (
                    <div className="mt-3 p-3 rounded-marca bg-red-500/10 border border-red-400/30" role="alertdialog" aria-label={`Confirmar eliminar ${s.nombre}`}>
                      <p className="text-sm">
                        ¿Eliminar <strong>{s.nombre}</strong>? Dejará de verse en la web.
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button type="button" onClick={() => setConfirmar(null)} className="min-h-11 rounded-marca border border-texto/25 text-sm">
                          Cancelar
                        </button>
                        <button type="button" onClick={() => eliminar(i)} className="min-h-11 rounded-marca bg-red-500 text-white text-sm font-semibold">
                          Sí, eliminar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2 flex items-center justify-between gap-1">
                      <button type="button" onClick={() => setConfirmar(i)} className="min-h-11 -ml-1 px-2 inline-flex items-center gap-1.5 text-sm text-red-300" aria-label={`Eliminar ${s.nombre}`}>
                        <Icono n="cerrar" className="w-4 h-4" /> Eliminar
                      </button>
                      <div className="flex gap-1">
                        <BotonIcono etiqueta="Subir" disabled={i === 0} onClick={() => (setServicios((l) => mover(l, i, -1)), marcar())} icono="izq" rotar />
                        <BotonIcono etiqueta="Bajar" disabled={i === servicios.length - 1} onClick={() => (setServicios((l) => mover(l, i, 1)), marcar())} icono="der" rotar />
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            {servicios.length === 0 && <p className="bg-superficie rounded-marca p-4 text-sm text-texto/60">No hay servicios. Añade al menos uno: la web los necesita para la reserva.</p>}
            <button
              type="button"
              onClick={() => (setServicios((l) => [...l, { nombre: 'Nuevo servicio', precio: 0, duracion: 30, visible: true }]), marcar())}
              className="mt-3 w-full min-h-12 rounded-marca border border-dashed border-texto/30 text-sm"
            >
              + Añadir servicio
            </button>
          </section>
        )}

        {pestana === 'horario' && (
          <section aria-labelledby="t-hor" className="mt-6">
            <Titulo id="t-hor" texto="Horario" />
            <ul className="space-y-3">
              {SEMANA.map((d) => {
                const tramos = horario[d] ?? [];
                const abierto = tramos.length > 0;
                const set = (t: Tramo[]) => (setHorario((h) => ({ ...h, [d]: t })), marcar());
                return (
                  <li key={d} className="bg-superficie rounded-marca p-4">
                    <div className="flex items-center justify-between">
                      <span className="capitalize font-medium">{DIAS[d]}</span>
                      <Interruptor activo={abierto} onChange={(v) => set(v ? [{ abre: '10:00', cierra: '20:00' }] : [])} etiqueta={`Abierto el ${DIAS[d]}`} oculta />
                    </div>
                    {tramos.map((t, k) => (
                      <div key={k} className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto] items-center gap-1.5">
                        <input type="time" value={t.abre} onChange={(e) => set(tramos.map((x, j) => (j === k ? { ...x, abre: e.target.value } : x)))} className={campo} aria-label="Abre" />
                        <span className="text-texto/50">–</span>
                        <input type="time" value={t.cierra} onChange={(e) => set(tramos.map((x, j) => (j === k ? { ...x, cierra: e.target.value } : x)))} className={campo} aria-label="Cierra" />
                        <BotonIcono etiqueta="Quitar tramo" onClick={() => set(tramos.filter((_, j) => j !== k))} icono="cerrar" />
                      </div>
                    ))}
                    {abierto && tramos.length < 2 && (
                      <button type="button" onClick={() => set([...tramos, { abre: '16:00', cierra: '20:00' }])} className="mt-2 min-h-11 text-sm text-acento">
                        + Turno de tarde
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>

            <Titulo id="t-cierres" texto="Festivos y vacaciones" className="mt-8" />
            <ul className="space-y-2">
              {cierres.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  <input type="date" value={c} onChange={(e) => (setCierres((l) => l.map((x, j) => (j === i ? e.target.value : x))), marcar())} className={campo} aria-label="Día cerrado" />
                  <BotonIcono etiqueta="Quitar día" onClick={() => (setCierres((l) => l.filter((_, j) => j !== i)), marcar())} icono="cerrar" />
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => (setCierres((l) => [...l, '']), marcar())} className="mt-3 w-full min-h-12 rounded-marca border border-dashed border-texto/30 text-sm">
              + Añadir día cerrado
            </button>
          </section>
        )}

        {pestana === 'galeria' && (
          <section aria-labelledby="t-gal" className="mt-6">
            <Titulo id="t-gal" texto="Galería" />
            <label className="flex items-center justify-center gap-2 w-full min-h-14 rounded-marca bg-acento text-sobre-acento text-sm font-semibold uppercase tracking-[0.15em] cursor-pointer">
              + Subir fotos
              <input
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => {
                  const nuevas = Array.from(e.target.files ?? []).map((f, k) => ({ id: Date.now() + k, alt: f.name.replace(/\.\w+$/, ''), url: URL.createObjectURL(f) }));
                  setFotos((l) => [...nuevas, ...l]);
                  marcar();
                }}
              />
            </label>
            <p className="text-xs text-texto/55 mt-2">Desde la galería del móvil o la cámara. Se optimizan solas (no importa el tamaño).</p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {fotos.map((f, i) => (
                <li key={f.id} className="bg-superficie rounded-marca overflow-hidden">
                  <div className="relative aspect-square">
                    {f.url ? (
                      // eslint-disable-next-line @next/next/no-img-element -- vista previa local (blob:) en la maqueta
                      <img src={f.url} alt={f.alt} className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <Generativo semilla={f.id + 1} />
                    )}
                    {i === 0 && <span className="absolute top-2 left-2 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.15em] bg-acento text-sobre-acento">Portada</span>}
                  </div>
                  <div className="p-2">
                    <input
                      value={f.alt}
                      onChange={(e) => (setFotos((l) => l.map((x) => (x.id === f.id ? { ...x, alt: e.target.value } : x))), marcar())}
                      aria-label="Descripción de la foto (para Google y lectores de pantalla)"
                      className="w-full min-h-11 bg-transparent text-xs border-b border-texto/15 outline-none focus:border-acento"
                    />
                    <div className="flex justify-between mt-1">
                      <BotonIcono etiqueta="Mover a la izquierda" disabled={i === 0} onClick={() => (setFotos((l) => mover(l, i, -1)), marcar())} icono="izq" />
                      <BotonIcono etiqueta="Eliminar foto" onClick={() => (setFotos((l) => l.filter((x) => x.id !== f.id)), marcar())} icono="cerrar" />
                      <BotonIcono etiqueta="Mover a la derecha" disabled={i === fotos.length - 1} onClick={() => (setFotos((l) => mover(l, i, 1)), marcar())} icono="der" />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {pestana === 'mas' && (
          <section aria-labelledby="t-mas" className="mt-6 space-y-6">
            <Titulo id="t-mas" texto="Aviso en la web" />
            <label className="block -mt-3">
              <span className={etq}>Aparece arriba de la web (vacío = sin aviso)</span>
              <textarea
                value={aviso}
                onChange={(e) => (setAviso(e.target.value), marcar())}
                rows={3}
                maxLength={120}
                placeholder="Ej.: Del 1 al 15 de agosto cerramos por vacaciones"
                className={`${campo} py-3`}
              />
              <span className="block text-right text-xs text-texto/45 mt-1">{aviso.length}/120</span>
            </label>
            <div className="bg-superficie rounded-marca p-4 text-sm text-texto/70 space-y-2">
              <p className="font-medium text-texto">Lo que NO se edita aquí</p>
              <p>Colores, tipografía, textos de portada y estructura: los cambia tu web designer (así la web no se rompe).</p>
            </div>
            <button type="button" onClick={() => setDentro(false)} className="w-full min-h-12 rounded-marca border border-texto/25 text-sm">
              Cerrar sesión
            </button>
          </section>
        )}
      </main>

      {borrado && (
        <div role="status" className="fixed inset-x-4 bottom-[calc(9.5rem+env(safe-area-inset-bottom))] z-40 max-w-xl mx-auto flex items-center justify-between gap-3 bg-texto text-fondo rounded-marca pl-4 pr-1 py-1 shadow-2xl">
          <span className="text-sm truncate">«{borrado.servicio.nombre}» eliminado</span>
          <button type="button" onClick={deshacer} className="min-h-11 px-3 text-sm font-semibold uppercase tracking-[0.12em] shrink-0">
            Deshacer
          </button>
        </div>
      )}

      {/* Barra de guardar: aparece solo con cambios pendientes */}
      {cambios && (
        <div className="fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-40 px-4">
          <div className="max-w-xl mx-auto flex gap-2 bg-superficie border border-texto/15 rounded-marca p-2 shadow-2xl">
            <button type="button" onClick={() => location.reload()} className="min-h-12 px-4 text-sm text-texto/70">
              Descartar
            </button>
            <button type="button" onClick={guardar} className="flex-1 min-h-12 rounded-marca bg-acento text-sobre-acento text-sm font-semibold uppercase tracking-[0.15em]">
              Guardar cambios
            </button>
          </div>
        </div>
      )}
      {toast && (
        <p role="status" className="fixed top-16 inset-x-4 z-50 max-w-xl mx-auto bg-emerald-500 text-black text-sm font-medium rounded-marca px-4 py-3 shadow-2xl">
          {toast}
        </p>
      )}

      <nav aria-label="Secciones del panel" className="fixed bottom-0 inset-x-0 z-40 bg-superficie/95 backdrop-blur border-t border-texto/10 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-xl mx-auto grid grid-cols-4">
          {(
            [
              ['servicios', 'Servicios'],
              ['horario', 'Horario'],
              ['galeria', 'Galería'],
              ['mas', 'Más'],
            ] as [Pestana, string][]
          ).map(([id, nombre]) => (
            <button
              key={id}
              type="button"
              onClick={() => setPestana(id)}
              aria-current={pestana === id ? 'page' : undefined}
              className={`min-h-16 text-[11px] uppercase tracking-[0.15em] border-t-2 ${pestana === id ? 'border-acento text-acento' : 'border-transparent text-texto/60'}`}
            >
              {nombre}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

function mover<T>(l: T[], i: number, d: number) {
  const j = i + d;
  if (j < 0 || j >= l.length) return l;
  const c = [...l];
  [c[i], c[j]] = [c[j], c[i]];
  return c;
}

function Titulo({ id, texto, className = '' }: { id: string; texto: string; className?: string }) {
  return (
    <h2 id={id} className={`titulo text-4xl mb-4 ${className}`}>
      {texto}
    </h2>
  );
}

function Interruptor({ activo, onChange, etiqueta, oculta }: { activo: boolean; onChange: (v: boolean) => void; etiqueta: string; oculta?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={activo}
      aria-label={etiqueta}
      onClick={() => onChange(!activo)}
      className="min-h-11 inline-flex items-center gap-2 shrink-0"
    >
      {!oculta && <span className="text-xs text-texto/70">{etiqueta}</span>}
      <span className={`relative block shrink-0 w-12 h-7 rounded-full transition-colors ${activo ? 'bg-acento' : 'bg-texto/20'}`}>
        <span className={`absolute top-0.5 left-0 w-6 h-6 rounded-full bg-white shadow transition-transform ${activo ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
      </span>
    </button>
  );
}

function BotonIcono({
  etiqueta,
  onClick,
  icono,
  disabled,
  rotar,
}: {
  etiqueta: string;
  onClick: () => void;
  icono: 'izq' | 'der' | 'cerrar';
  disabled?: boolean;
  rotar?: boolean;
}) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={etiqueta} className="w-11 h-11 grid place-items-center rounded-marca text-texto/70 disabled:opacity-25">
      <Icono n={icono} className={`w-5 h-5 ${rotar ? 'rotate-90' : ''}`} />
    </button>
  );
}

function Acceso({ onEntrar }: { onEntrar: () => void }) {
  const [email, setEmail] = useState('');
  const [enviado, setEnviado] = useState(false);
  return (
    <main className="min-h-[100svh] grid place-items-center px-5">
      <div className="w-full max-w-sm">
        <p className="etiqueta mb-3">Panel · {NEGOCIO.nombre}</p>
        <h1 className="titulo text-5xl">Entrar</h1>
        {!enviado ? (
          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setEnviado(true);
            }}
          >
            <label className="block">
              <span className={etq}>Tu email</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" className={campo} placeholder="tu@negocio.es" />
            </label>
            <button className="w-full min-h-14 rounded-marca bg-acento text-sobre-acento text-sm font-semibold uppercase tracking-[0.15em]">Enviarme el enlace</button>
            <p className="text-xs text-texto/55">Sin contraseñas: te llega un enlace al correo y entras con un toque.</p>
          </form>
        ) : (
          <div className="mt-8 space-y-4">
            <p className="text-texto/80">
              Te hemos enviado un enlace a <strong>{email}</strong>. Ábrelo en este móvil.
            </p>
            <button type="button" onClick={onEntrar} className="w-full min-h-14 rounded-marca bg-acento text-sobre-acento text-sm font-semibold uppercase tracking-[0.15em]">
              Simular que abro el enlace
            </button>
          </div>
        )}
        <Link href="/" className="mt-6 min-h-11 inline-flex items-center text-sm text-texto/60 underline underline-offset-4">
          Volver a la web
        </Link>
      </div>
    </main>
  );
}
