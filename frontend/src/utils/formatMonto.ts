/** Formatea montos en pesos argentinos: `$ 1.245.000` */
export function formatMonto(valor: number): string {
  const abs = Math.abs(valor)
  const formatted = abs.toLocaleString('es-AR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
  const sign = valor < 0 ? '- ' : ''
  return `$ ${sign}${formatted}`
}

export function formatMontoConSigno(
  valor: number,
  tipo: 'ingreso' | 'egreso' | 'neutro' = 'neutro',
): string {
  const base = formatMonto(Math.abs(valor))
  if (tipo === 'ingreso') return `+ ${base}`
  if (tipo === 'egreso') return `- ${base}`
  return base
}

/** Versión compacta para ejes de gráficos: $ 1.2M, $ 850K */
export function formatMontoCompacto(valor: number): string {
  const abs = Math.abs(valor)
  if (abs >= 1_000_000) return `$ ${(abs / 1_000_000).toFixed(1)}M`
  if (abs >= 1_000) return `$ ${(abs / 1_000).toFixed(0)}K`
  return `$ ${abs}`
}
