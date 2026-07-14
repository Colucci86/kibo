import { Router } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { validate } from '../middleware/validate'
import { idParamSchema } from '../validators/ingreso.schema'
import {
  egresoBodySchema,
  egresoQuerySchema,
  egresoUpdateSchema,
} from '../validators/egreso.schema'
import * as controller from '../controllers/egreso.controller'

const router = Router()

router.get(
  '/',
  validate(egresoQuerySchema, 'query'),
  asyncHandler(controller.list),
)

router.post(
  '/',
  validate(egresoBodySchema, 'body'),
  asyncHandler(controller.create),
)

router.put(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(egresoUpdateSchema, 'body'),
  asyncHandler(controller.update),
)

router.delete(
  '/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(controller.remove),
)

export default router
