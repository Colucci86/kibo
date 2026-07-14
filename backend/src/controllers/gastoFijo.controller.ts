import type { Request, Response } from 'express'
import { ok } from '../types/api'
import * as gastoFijoService from '../services/gastoFijo.service'
import type {
  GastoFijoBody,
  GastoFijoUpdate,
} from '../validators/gastoFijo.schema'

export async function list(_req: Request, res: Response): Promise<void> {
  const data = await gastoFijoService.listGastosFijos()
  res.json(ok(data, 'Gastos fijos obtenidos'))
}

export async function create(req: Request, res: Response): Promise<void> {
  const body = req.body as GastoFijoBody
  const data = await gastoFijoService.createGastoFijo(body)
  res.status(201).json(ok(data, 'Gasto fijo creado'))
}

export async function update(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id)
  const body = req.body as GastoFijoUpdate
  const data = await gastoFijoService.updateGastoFijo(id, body)
  res.json(ok(data, 'Gasto fijo actualizado'))
}

export async function remove(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id)
  await gastoFijoService.deleteGastoFijo(id)
  res.json(ok(null, 'Gasto fijo eliminado'))
}

export async function togglePagar(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id)
  const data = await gastoFijoService.togglePagarGastoFijo(id)
  const estado = data.pagadoEsteMes ? 'marcado como pagado' : 'marcado como pendiente'
  res.json(ok(data, `Gasto fijo ${estado}`))
}
