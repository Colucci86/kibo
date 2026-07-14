import { prisma } from '../prisma/client'
import { formatMes, mesActual, parseMes } from '../utils/mes'

export interface ResumenData {
  mes: string
  totalIngresos: number
  totalEgresos: number
  saldo: number
  ahorroSugerido: number
  ahorroRealizado: number // 10% de ahorro efectivamente guardado
  saldoDisponibleReal: number // saldo - ahorroRealizado
  egresosPorCategoria: { categoria: string; total: number }[]
  categoriaMasCara: string | null
  mesConMasGastos: string | null
}

export async function getResumen(mes?: string): Promise<ResumenData> {
  const periodo = mes ?? mesActual()
  const { inicio, fin } = parseMes(periodo)

  const [ingresos, egresos] = await Promise.all([
    prisma.ingreso.findMany({
      where: { fecha: { gte: inicio, lt: fin } },
      select: { monto: true, diezPorCientoGuardado: true },
    }),
    prisma.egreso.findMany({
      where: { fecha: { gte: inicio, lt: fin } },
      select: { monto: true, categoria: true },
    }),
  ])

  const totalIngresos = sumMontos(ingresos)
  const totalEgresos = sumMontos(egresos)
  const saldo = totalIngresos - totalEgresos
  const ahorroSugerido = round2(totalIngresos * 0.2)

  // Calcular el 10% de ahorro de los ingresos guardados (tildados)
  const ahorroRealizado = ingresos
    .filter((i) => i.diezPorCientoGuardado)
    .reduce((acc, i) => acc + (i.monto * 0.1), 0)

  const saldoDisponibleReal = saldo - ahorroRealizado

  const porCategoria = new Map<string, number>()
  for (const e of egresos) {
    porCategoria.set(e.categoria, (porCategoria.get(e.categoria) ?? 0) + e.monto)
  }

  const egresosPorCategoria = [...porCategoria.entries()]
    .map(([categoria, total]) => ({ categoria, total: round2(total) }))
    .sort((a, b) => b.total - a.total)

  const categoriaMasCara =
    egresosPorCategoria.length > 0
      ? (egresosPorCategoria[0]?.categoria ?? null)
      : null

  const mesConMasGastos = await findMesConMasGastos(periodo)

  return {
    mes: periodo,
    totalIngresos: round2(totalIngresos),
    totalEgresos: round2(totalEgresos),
    saldo: round2(saldo),
    ahorroSugerido,
    ahorroRealizado: round2(ahorroRealizado),
    saldoDisponibleReal: round2(saldoDisponibleReal),
    egresosPorCategoria,
    categoriaMasCara,
    mesConMasGastos,
  }
}

async function findMesConMasGastos(
  mesReferencia: string,
): Promise<string | null> {
  const { inicio: finExclusivo } = parseMes(nextMes(mesReferencia))
  const inicioVentana = addMonths(parseMes(mesReferencia).inicio, -5)

  const egresos = await prisma.egreso.findMany({
    where: {
      fecha: { gte: inicioVentana, lt: finExclusivo },
    },
    select: { fecha: true, monto: true },
  })

  if (egresos.length === 0) return null

  const porMes = new Map<string, number>()
  for (const e of egresos) {
    const key = formatMes(e.fecha)
    porMes.set(key, (porMes.get(key) ?? 0) + e.monto)
  }

  let maxMes: string | null = null
  let maxTotal = -1
  for (const [m, total] of porMes) {
    if (total > maxTotal) {
      maxTotal = total
      maxMes = m
    }
  }
  return maxMes
}

function sumMontos(items: { monto: number }[]): number {
  return items.reduce((acc, item) => acc + item.monto, 0)
}

function round2(n: number): number {
  return Math.round(n * 100) / 100
}

function addMonths(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, 1)
}

function nextMes(mes: string): string {
  const { inicio } = parseMes(mes)
  return formatMes(addMonths(inicio, 1))
}
