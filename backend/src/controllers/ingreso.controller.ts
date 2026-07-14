import type { Request, Response } from 'express'
import { ok } from '../types/api'
import * as ingresoService from '../services/ingreso.service'
import type { IngresoBody, IngresoUpdate } from '../validators/ingreso.schema'

export async function list(req: Request, res: Response): Promise<void> {
  const mes =
    typeof req.query.mes === 'string' ? req.query.mes : undefined
  const data = await ingresoService.listIngresos(mes)
  res.json(ok(data, 'Ingresos obtenidos'))
}

export async function create(req: Request, res: Response): Promise<void> {
  const body = req.body as IngresoBody
  const data = await ingresoService.createIngreso(body)
  res.status(201).json(ok(data, 'Ingreso creado'))
}

export async function update(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id)
  const body = req.body as IngresoUpdate
  const data = await ingresoService.updateIngreso(id, body)
  res.json(ok(data, 'Ingreso actualizado'))
}

export async function remove(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id)
  await ingresoService.deleteIngreso(id)
  res.json(ok(null, 'Ingreso eliminado'))
}
