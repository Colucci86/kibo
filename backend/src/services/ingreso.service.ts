import type { Ingreso, Prisma } from '@prisma/client'
import { prisma } from '../prisma/client'
import { AppError } from '../middleware/errorHandler'
import { mesActual, parseMes } from '../utils/mes'
import type { IngresoBody, IngresoUpdate } from '../validators/ingreso.schema'

export async function listIngresos(mes?: string): Promise<Ingreso[]> {
  const periodo = mes ?? mesActual()
  const { inicio, fin } = parseMes(periodo)

  return prisma.ingreso.findMany({
    where: {
      fecha: { gte: inicio, lt: fin },
    },
    orderBy: { fecha: 'desc' },
  })
}

export async function createIngreso(data: IngresoBody): Promise<Ingreso> {
  return prisma.ingreso.create({
    data: {
      fecha: data.fecha,
      descripcion: data.descripcion,
      monto: data.monto,
      categoria: data.categoria,
      observacion: data.observacion ?? null,
      medioPago: data.medioPago,
      diezPorCientoGuardado: data.diezPorCientoGuardado,
    },
  })
}

export async function updateIngreso(
  id: number,
  data: IngresoUpdate,
 ): Promise<Ingreso> {
  await assertIngresoExists(id)

  const payload: Prisma.IngresoUpdateInput = {}
  if (data.fecha !== undefined) payload.fecha = data.fecha
  if (data.descripcion !== undefined) payload.descripcion = data.descripcion
  if (data.monto !== undefined) payload.monto = data.monto
  if (data.categoria !== undefined) payload.categoria = data.categoria
  if (data.observacion !== undefined) payload.observacion = data.observacion
  if (data.medioPago !== undefined) payload.medioPago = data.medioPago
  if (data.diezPorCientoGuardado !== undefined) {
    payload.diezPorCientoGuardado = data.diezPorCientoGuardado
  }

  return prisma.ingreso.update({ where: { id }, data: payload })
}

export async function deleteIngreso(id: number): Promise<void> {
  await assertIngresoExists(id)
  await prisma.ingreso.delete({ where: { id } })
}

async function assertIngresoExists(id: number): Promise<void> {
  const found = await prisma.ingreso.findUnique({ where: { id } })
  if (!found) {
    throw new AppError(`Ingreso #${id} no encontrado`, 404)
  }
}
