import { Router } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { validate } from '../middleware/validate'
import {
  idParamSchema,
  ingresoBodySchema,
  ingresoUpdateSchema,
  mesQuerySchema,
} from '../validators/ingreso.schema'
import * as controller from '../controllers/ingreso.controller'

const router = Router()

router.get(
  '/',
  validate(mesQuerySchema, 'query'),
  asyncHandler(controller.list),
)

router.post(
  '/',
  validate(ingresoBodySchema, 'body'),
  asyncHandler(controller.create),
)

router.put(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(ingresoUpdateSchema, 'body'),
  asyncHandler(controller.update),
)

router.delete(
  '/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(controller.remove),
)

export default router
