'use client';

import { useEffect, useRef, useState } from 'react';
import { NEGOCIO } from '@config/negocio';
import { proximosDias, type DiaReservable } from '@/lib/horario';
import { duracion, precio } from '@/lib/formato';
import { waHref } from '@/lib/reservas';
import { sectorTx, tx } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { useIdioma } from '@/lib/useIdioma';
import { EVENTO_RESERVA, type DetalleReserva } from './BotonReservar';
import Icono from './Icono';

const chip = (activo: boolean) =>
  `min-h-11 px-4 inline-flex items-center justify-center rounded-marca border text-sm whitespace-nowrap transition-colors ${
    activo ? 'bg-acento text-sobre-acento border-acento' : 'border-texto/20 text-texto/80'
  }`;

/**
 * Hoja inferior de reserva. NO es un sistema de reservas: arma un WhatsApp con servicio, día,
 * franja y profesional, y el negocio confirma la hora a mano (como ya hacen hoy).
 * En modo 'enlace' + incrustar, muestra Booksy/Treatwell dentro de la hoja.
 */
export default function HojaReserva() {
  const l = useIdioma();
  const t = textos(l).hoja;
  const ref = useRef<HTMLDialogElement>(null);
  /** Índice del servicio en NEGOCIO.servicios; -1 = sin elegir */
  const [servicio, setServicio] = useState(-1);
  const [profesional, setProfesional] = useState('');
  const [dias, setDias] = useState<DiaReservable[]>([]);
  const [dia, setDia] = useState('');
  const [franja, setFranja] = useState('cualquiera');
  const [nombre, setNombre] = useState('');
  const sector = sectorTx(l);
  const r = NEGOCIO.reservas;
  const conEquipo = NEGOCIO.equipo.length > 1 && NEGOCIO.secciones?.equipo !== false;

  useEffect(() => {
    const abrir = (e: Event) => {
      const d = (e as CustomEvent<DetalleReserva>).detail ?? {};
      const proximos = proximosDias(l, 7);
      setDias(proximos);
      setDia((actual) => (proximos.some((p) => p.iso === actual) ? actual : (proximos[0]?.iso ?? '')));
      if (d.servicio !== undefined) setServicio(d.servicio);
      if (d.profesional) setProfesional(d.profesional);
      ref.current?.showModal();
    };
    window.addEventListener(EVENTO_RESERVA, abrir);
    return () => window.removeEventListener(EVENTO_RESERVA, abrir);
  }, [l]);

  const cerrar = () => ref.current?.close();
  const diaSel = dias.find((d) => d.iso === dia);
  const franjas = diaSel?.franjas ?? [];
  const franjaValida = franja === 'cualquiera' || franjas.includes(franja as never) ? franja : 'cualquiera';
  const s = NEGOCIO.servicios[servicio];

  const texto = textos(l).mensaje({
    servicio: s ? `${tx(s.nombre, l)} (${duracion(s.duracion)})` : undefined,
    dia: diaSel?.larga,
    franja: franjaValida === 'cualquiera' ? undefined : (franjaValida as 'mañana' | 'tarde'),
    profesional: profesional || undefined,
    nombre: nombre.trim() || undefined,
  });

  return (
    <dialog
      ref={ref}
      className="hoja rounded-t-marca sm:rounded-marca"
      aria-labelledby="hoja-titulo"
      onClick={(e) => e.target === e.currentTarget && cerrar()}
    >
      <div className="flex items-center justify-between px-5 pt-4 pb-2">
        <h2 id="hoja-titulo" className="titulo text-3xl">{sector.reservar}</h2>
        <button type="button" onClick={cerrar} className="w-11 h-11 -mr-2 grid place-items-center text-texto/70" aria-label={t.cerrar}>
          <Icono n="cerrar" className="w-6 h-6" />
        </button>
      </div>

      {r.modo === 'enlace' ? (
        <div className="px-5 pb-6">
          <iframe src={r.enlace} title={t.reservarEn(r.proveedor)} className="w-full h-[70svh] bg-white rounded-marca" loading="lazy" />
          <a href={r.enlace} target="_blank" rel="noopener noreferrer" className="mt-3 min-h-11 inline-flex items-center gap-2 text-sm underline underline-offset-4">
            {t.noCarga(r.proveedor)} <Icono n="flecha" className="w-4 h-4" />
          </a>
        </div>
      ) : (
        <form className="px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] space-y-5" onSubmit={(e) => e.preventDefault()}>
          <label className="block">
            <span className="block text-xs uppercase tracking-[0.2em] text-texto/60 mb-2">{t.servicio}</span>
            <select
              value={servicio}
              onChange={(e) => setServicio(Number(e.target.value))}
              className="w-full min-h-12 px-3 bg-fondo border border-texto/20 rounded-marca text-base"
            >
              <option value={-1}>{t.noSe}</option>
              {NEGOCIO.servicios.map((x, i) => (
                <option key={i} value={i}>
                  {tx(x.nombre, l)} · {duracion(x.duracion)} · {precio(x.precio, l, x.desde)}
                </option>
              ))}
            </select>
          </label>

          <fieldset>
            <legend className="text-xs uppercase tracking-[0.2em] text-texto/60 mb-2">{t.dia}</legend>
            <div className="carrusel gap-2 -mx-5 px-5">
              {dias.map((d) => (
                <button key={d.iso} type="button" onClick={() => setDia(d.iso)} className={chip(d.iso === dia)} aria-pressed={d.iso === dia}>
                  {d.etiqueta}
                </button>
              ))}
            </div>
          </fieldset>

          {franjas.length > 0 && (
            <fieldset>
              <legend className="text-xs uppercase tracking-[0.2em] text-texto/60 mb-2">{t.franja}</legend>
              <div className="flex flex-wrap gap-2">
                {(['cualquiera', ...franjas] as const).map((f) => (
                  <button key={f} type="button" onClick={() => setFranja(f)} className={chip(franjaValida === f)} aria-pressed={franjaValida === f}>
                    {f === 'cualquiera' ? t.meDaIgual : f === 'mañana' ? t.porLaManana : t.porLaTarde}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {conEquipo && (
            <fieldset data-min-nivel="escaparate">
              <legend className="text-xs uppercase tracking-[0.2em] text-texto/60 mb-2">{t.conQuien}</legend>
              <div className="flex flex-wrap gap-2">
                {['', ...NEGOCIO.equipo.map((p) => p.nombre)].map((p) => (
                  <button key={p || 'x'} type="button" onClick={() => setProfesional(p)} className={chip(profesional === p)} aria-pressed={profesional === p}>
                    {p || t.cualquiera}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <label className="block">
            <span className="block text-xs uppercase tracking-[0.2em] text-texto/60 mb-2">{t.nombre}</span>
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              autoComplete="given-name"
              className="w-full min-h-12 px-3 bg-fondo border border-texto/20 rounded-marca text-base"
            />
          </label>

          <a
            href={waHref(texto)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={cerrar}
            className="flex items-center justify-center gap-2.5 w-full min-h-14 bg-acento text-sobre-acento rounded-marca text-sm font-semibold uppercase tracking-[0.15em]"
          >
            <Icono n="whatsapp" className="w-5 h-5" /> {t.enviar}
          </a>
          <p className="text-xs text-texto/55 text-center -mt-2">{t.nota}</p>
        </form>
      )}
    </dialog>
  );
}
