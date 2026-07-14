/** Suma o resta meses a un string YYYY-MM */
export function shiftMes(mes: string, delta: number): string {
  const match = /^(\d{4})-(\d{2})$/.exec(mes)
  if (!match) return mes

  const year = Number(match[1])
  const monthIndex = Number(match[2]) - 1
  const date = new Date(year, monthIndex + delta, 1)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}`
}

/** Convierte Date o ISO a valor de input type="date" (YYYY-MM-DD) en local */
export function toDateInputValue(fecha: string | Date): string {
  const d = typeof fecha === 'string' ? new Date(fecha) : fecha
  if (Number.isNaN(d.getTime())) {
    return toDateInputValue(new Date())
  }
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function todayInputValue(): string {
  return toDateInputValue(new Date())
}

/** Evita que YYYY-MM-DD se interprete como UTC midnight (corrige el mes en AR). */
export function dateInputToIso(fecha: string): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return `${fecha}T12:00:00`
  }
  return fecha
}
