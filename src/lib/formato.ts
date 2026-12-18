const eur = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2, minimumFractionDigits: 0 });

export function precio(valor: number | null, desde = false) {
  if (valor === null) return 'Consultar';
  return `${desde ? 'desde ' : ''}${eur.format(valor)}`;
}

/** 30 → "30 min", 90 → "1 h 30" */
export function duracion(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m}` : `${h} h`;
}

export function fechaCorta(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', timeZone: 'UTC' });
}
