import type { Request, Response } from 'express'
import { ok } from '../types/api'
import * as resumenService from '../services/resumen.service'

export async function get(req: Request, res: Response): Promise<void> {
  const mes =
    typeof req.query.mes === 'string' ? req.query.mes : undefined
  const data = await resumenService.getResumen(mes)
  res.json(ok(data, 'Resumen obtenido'))
}
