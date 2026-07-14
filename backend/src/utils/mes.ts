/** Parsea ?mes=YYYY-MM a rango inclusivo [inicio, fin) en hora local. */
export function parseMes(mes: string): { inicio: Date; fin: Date } {
  const match = /^(\d{4})-(\d{2})$/.exec(mes)
  if (!match) {
    throw new Error(`Mes inválido: "${mes}". Usá el formato YYYY-MM.`)
  }

  const year = Number(match[1])
  const month = Number(match[2]) // 1-12

  if (month < 1 || month > 12) {
    throw new Error(`Mes inválido: "${mes}". El mes debe estar entre 01 y 12.`)
  }

  const inicio = new Date(year, month - 1, 1, 0, 0, 0, 0)
  const fin = new Date(year, month, 1, 0, 0, 0, 0)
  return { inicio, fin }
}

/** Mes actual en formato YYYY-MM (hora local). */
export function mesActual(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}`
}

/** Formatea Date a YYYY-MM. */
export function formatMes(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}`
}
