import type { Egreso, Prisma } from '@prisma/client'
import { prisma } from '../prisma/client'
import { AppError } from '../middleware/errorHandler'
import { mesActual, parseMes } from '../utils/mes'
import type { EgresoBody, EgresoUpdate } from '../validators/egreso.schema'

interface ListEgresosFilters {
  mes?: string
  categoria?: string
}

export async function listEgresos(
  filters: ListEgresosFilters,
): Promise<Egreso[]> {
  const periodo = filters.mes ?? mesActual()
  const { inicio, fin } = parseMes(periodo)

  return prisma.egreso.findMany({
    where: {
      fecha: { gte: inicio, lt: fin },
      ...(filters.categoria ? { categoria: filters.categoria } : {}),
    },
    orderBy: { fecha: 'desc' },
  })
}

export async function createEgreso(data: EgresoBody): Promise<Egreso> {
  return prisma.egreso.create({
    data: {
      fecha: data.fecha,
      descripcion: data.descripcion,
      monto: data.monto,
      categoria: data.categoria,
      esImpulsivo: data.esImpulsivo,
      observacion: data.observacion ?? null,
    },
  })
}

export async function updateEgreso(
  id: number,
  data: EgresoUpdate,
): Promise<Egreso> {
  await assertEgresoExists(id)

  const payload: Prisma.EgresoUpdateInput = {}
  if (data.fecha !== undefined) payload.fecha = data.fecha
  if (data.descripcion !== undefined) payload.descripcion = data.descripcion
  if (data.monto !== undefined) payload.monto = data.monto
  if (data.categoria !== undefined) payload.categoria = data.categoria
  if (data.esImpulsivo !== undefined) payload.esImpulsivo = data.esImpulsivo
  if (data.observacion !== undefined) {
    payload.observacion = data.observacion
  }

  return prisma.egreso.update({ where: { id }, data: payload })
}

export async function deleteEgreso(id: number): Promise<void> {
  await assertEgresoExists(id)
  await prisma.egreso.delete({ where: { id } })
}

async function assertEgresoExists(id: number): Promise<void> {
  const found = await prisma.egreso.findUnique({ where: { id } })
  if (!found) {
    throw new AppError(`Egreso #${id} no encontrado`, 404)
  }
}
