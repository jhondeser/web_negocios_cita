import { NEGOCIO } from '@config/negocio';
import type { Tramo } from '@config/tipos';

/** Orden de la semana para mostrar el horario (empieza en lunes) */
export const SEMANA = [1, 2, 3, 4, 5, 6, 0] as const;
export const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DIAS_CORTOS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];

const aMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h === 0 && m === 0 ? 24 * 60 : h * 60 + m; // 00:00 como cierre = medianoche
};
/** "09:30" → "9:30" (más natural leído en voz alta) */
export const hora = (hhmm: string) => hhmm.replace(/^0(\d)/, '$1');

const tramosDe = (dia: number): Tramo[] => NEGOCIO.horario[dia as 0] ?? [];

/** Día, minuto y fecha (AAAA-MM-DD) en la zona horaria del negocio, no en la del móvil. */
export function ahoraLocal(fecha = new Date()) {
  const p = new Intl.DateTimeFormat('en-US', {
    timeZone: NEGOCIO.zonaHoraria,
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(fecha);
  const g = (t: string) => p.find((x) => x.type === t)?.value ?? '';
  return {
    dia: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')),
    minutos: Number(g('hour')) * 60 + Number(g('minute')),
    iso: `${g('year')}-${g('month')}-${g('day')}`,
    diaMes: Number(g('day')),
    mes: Number(g('month')),
  };
}

const cerradoPuntual = (iso: string) => (NEGOCIO.cierres ?? []).includes(iso);
const diaEn = (fecha: Date, offset: number) => ahoraLocal(new Date(fecha.getTime() + offset * 86_400_000));

export function textoTramos(tramos: Tramo[]) {
  if (!tramos.length) return 'Cerrado';
  return tramos.map((t) => `${hora(t.abre)} – ${hora(t.cierra)}`).join(' · ');
}

export function tramosDelDia(dia: number) {
  return tramosDe(dia);
}

/** "Abierto · hasta las 20:30" / "Cerrado · abre mañana a las 9:30" */
export function estadoAbierto(fecha = new Date()): { abierto: boolean; texto: string } {
  const hoy = ahoraLocal(fecha);
  const tramosHoy = cerradoPuntual(hoy.iso) ? [] : tramosDe(hoy.dia);
  const actual = tramosHoy.find((t) => hoy.minutos >= aMin(t.abre) && hoy.minutos < aMin(t.cierra));
  if (actual) {
    const quedan = aMin(actual.cierra) - hoy.minutos;
    return { abierto: true, texto: quedan <= 30 ? `Cierra en ${quedan} min` : `Abierto hasta las ${hora(actual.cierra)}` };
  }
  const luego = tramosHoy.find((t) => aMin(t.abre) > hoy.minutos);
  if (luego) return { abierto: false, texto: `Cerrado · abre hoy a las ${hora(luego.abre)}` };

  for (let i = 1; i <= 14; i++) {
    const d = diaEn(fecha, i);
    if (cerradoPuntual(d.iso)) continue;
    const primero = tramosDe(d.dia)[0];
    if (primero) {
      const cuando = i === 1 ? 'mañana' : `el ${DIAS[d.dia]}`;
      return { abierto: false, texto: `Cerrado · abre ${cuando} a las ${hora(primero.abre)}` };
    }
  }
  return { abierto: false, texto: 'Cerrado temporalmente' };
}

export type Franja = 'mañana' | 'tarde';
export type DiaReservable = { iso: string; etiqueta: string; larga: string; franjas: Franja[] };

/** Próximos días abiertos para la hoja de reserva por WhatsApp (salta cierres y lo que ya pasó hoy). */
export function proximosDias(cuantos = 7, fecha = new Date()): DiaReservable[] {
  const out: DiaReservable[] = [];
  for (let i = 0; out.length < cuantos && i < 30; i++) {
    const d = diaEn(fecha, i);
    if (cerradoPuntual(d.iso)) continue;
    // Hoy: solo lo que queda con al menos 30 min de margen
    const desde = i === 0 ? d.minutos + 30 : 0;
    const tramos = tramosDe(d.dia).filter((t) => aMin(t.cierra) > desde);
    if (!tramos.length) continue;
    const franjas: Franja[] = [];
    if (tramos.some((t) => aMin(t.abre) < 14 * 60 && Math.max(aMin(t.abre), desde) < 14 * 60)) franjas.push('mañana');
    if (tramos.some((t) => aMin(t.cierra) > 15 * 60)) franjas.push('tarde');
    const fechaCorta = `${d.diaMes}/${d.mes}`;
    const etiqueta = i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : `${DIAS_CORTOS[d.dia]} ${d.diaMes}`;
    const larga = i === 0 ? `hoy (${fechaCorta})` : i === 1 ? `mañana (${fechaCorta})` : `el ${DIAS[d.dia]} ${fechaCorta}`;
    out.push({ iso: d.iso, etiqueta, larga, franjas });
  }
  return out;
}

/** Festivos/cierres que aún no han pasado, para avisar bajo el horario. */
export function proximosCierres(fecha = new Date()) {
  const hoy = ahoraLocal(fecha).iso;
  return (NEGOCIO.cierres ?? []).filter((c) => c >= hoy).slice(0, 3);
}
