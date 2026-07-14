import { Router } from 'express'
import { asyncHandler } from '../utils/asyncHandler'
import { validate } from '../middleware/validate'
import { resumenQuerySchema } from '../validators/resumen.schema'
import * as controller from '../controllers/resumen.controller'

const router = Router()

router.get(
  '/',
  validate(resumenQuerySchema, 'query'),
  asyncHandler(controller.get),
)

export default router
