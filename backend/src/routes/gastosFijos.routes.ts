import { Router } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { validate } from '../middleware/validate'
import { idParamSchema } from '../validators/ingreso.schema'
import {
  gastoFijoBodySchema,
  gastoFijoUpdateSchema,
} from '../validators/gastoFijo.schema'
import * as controller from '../controllers/gastoFijo.controller'

const router = Router()

router.get('/', asyncHandler(controller.list))

router.post(
  '/',
  validate(gastoFijoBodySchema, 'body'),
  asyncHandler(controller.create),
)

router.put(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(gastoFijoUpdateSchema, 'body'),
  asyncHandler(controller.update),
)

router.delete(
  '/:id',
  validate(idParamSchema, 'params'),
  asyncHandler(controller.remove),
)

router.patch(
  '/:id/pagar',
  validate(idParamSchema, 'params'),
  asyncHandler(controller.togglePagar),
)

export default router
