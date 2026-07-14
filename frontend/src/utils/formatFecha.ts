const MESES_CORTOS = [
  'Ene',
  'Feb',
  'Mar',
  'Abr',
  'May',
  'Jun',
  'Jul',
  'Ago',
  'Sep',
  'Oct',
  'Nov',
  'Dic',
] as const

/** Formatea fechas en español: "15 Jul 2025" */
export function formatFecha(fecha: string | Date): string {
  const d = typeof fecha === 'string' ? new Date(fecha) : fecha
  if (Number.isNaN(d.getTime())) return '—'

  const dia = d.getDate()
  const mes = MESES_CORTOS[d.getMonth()] ?? '—'
  const anio = d.getFullYear()
  return `${dia} ${mes} ${anio}`
}

/** "Julio 2025" a partir de YYYY-MM */
export function formatMesLargo(mes: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(mes)
  if (!match) return mes

  const anio = match[1]
  const mesNum = Number(match[2])
  const nombres = [
    'Enero',
    'Febrero',
    'Marzo',
    'Abril',
    'Mayo',
    'Junio',
    'Julio',
    'Agosto',
    'Septiembre',
    'Octubre',
    'Noviembre',
    'Diciembre',
  ]
  const nombre = nombres[mesNum - 1]
  if (!nombre || !anio) return mes
  return `${nombre} ${anio}`
}
