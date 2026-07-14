import type { GastoFijo, Prisma } from '@prisma/client'
import { prisma } from '../prisma/client'
import { AppError } from '../middleware/errorHandler'
import type {
  GastoFijoBody,
  GastoFijoUpdate,
} from '../validators/gastoFijo.schema'

export async function listGastosFijos(): Promise<GastoFijo[]> {
  return prisma.gastoFijo.findMany({
    orderBy: { vencimiento: 'asc' },
  })
}

export async function createGastoFijo(data: GastoFijoBody): Promise<GastoFijo> {
  return prisma.gastoFijo.create({
    data: {
      nombre: data.nombre,
      monto: data.monto,
      categoria: data.categoria,
      frecuencia: data.frecuencia,
      vencimiento: data.vencimiento,
      pagadoEsteMes: data.pagadoEsteMes,
      icono: data.icono ?? null,
    },
  })
}

export async function updateGastoFijo(
  id: number,
  data: GastoFijoUpdate,
): Promise<GastoFijo> {
  await assertGastoFijoExists(id)

  const payload: Prisma.GastoFijoUpdateInput = {}
  if (data.nombre !== undefined) payload.nombre = data.nombre
  if (data.monto !== undefined) payload.monto = data.monto
  if (data.categoria !== undefined) payload.categoria = data.categoria
  if (data.frecuencia !== undefined) payload.frecuencia = data.frecuencia
  if (data.vencimiento !== undefined) payload.vencimiento = data.vencimiento
  if (data.pagadoEsteMes !== undefined) {
    payload.pagadoEsteMes = data.pagadoEsteMes
  }
  if (data.icono !== undefined) payload.icono = data.icono

  return prisma.gastoFijo.update({ where: { id }, data: payload })
}

export async function deleteGastoFijo(id: number): Promise<void> {
  await assertGastoFijoExists(id)
  await prisma.gastoFijo.delete({ where: { id } })
}

/** Toggle pagadoEsteMes — no genera un Egreso. */
export async function togglePagarGastoFijo(id: number): Promise<GastoFijo> {
  const gasto = await prisma.gastoFijo.findUnique({ where: { id } })
  if (!gasto) {
    throw new AppError(`Gasto fijo #${id} no encontrado`, 404)
  }

  return prisma.gastoFijo.update({
    where: { id },
    data: { pagadoEsteMes: !gasto.pagadoEsteMes },
  })
}

async function assertGastoFijoExists(id: number): Promise<void> {
  const found = await prisma.gastoFijo.findUnique({ where: { id } })
  if (!found) {
    throw new AppError(`Gasto fijo #${id} no encontrado`, 404)
  }
}
