import type { Request, Response } from 'express'
import { ok } from '../types/api'
import * as egresoService from '../services/egreso.service'
import type { EgresoBody, EgresoUpdate } from '../validators/egreso.schema'
import type { CategoriaEgreso } from '../types/categorias'

export async function list(req: Request, res: Response): Promise<void> {
  const mes =
    typeof req.query.mes === 'string' ? req.query.mes : undefined
  const categoria =
    typeof req.query.categoria === 'string'
      ? (req.query.categoria as CategoriaEgreso)
      : undefined

  const data = await egresoService.listEgresos({ mes, categoria })
  res.json(ok(data, 'Egresos obtenidos'))
}

export async function create(req: Request, res: Response): Promise<void> {
  const body = req.body as EgresoBody
  const data = await egresoService.createEgreso(body)
  res.status(201).json(ok(data, 'Egreso creado'))
}

export async function update(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id)
  const body = req.body as EgresoUpdate
  const data = await egresoService.updateEgreso(id, body)
  res.json(ok(data, 'Egreso actualizado'))
}

export async function remove(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id)
  await egresoService.deleteEgreso(id)
  res.json(ok(null, 'Egreso eliminado'))
}
