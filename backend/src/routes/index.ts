import { Router } from 'express'
import ingresosRoutes from './ingresos.routes'
import egresosRoutes from './egresos.routes'
import gastosFijosRoutes from './gastosFijos.routes'
import resumenRoutes from './resumen.routes'
import { prisma } from '../prisma/client'
import { ok } from '../types/api'

const router = Router()

router.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    res.json(
      ok({ status: 'ok', database: 'connected' }, 'KIBO API operativa — Fase 2'),
    )
  } catch {
    res.status(503).json({
      success: false,
      message: 'API ok; base de datos no disponible',
      data: { status: 'degraded', database: 'disconnected' },
    })
  }
})

router.use('/ingresos', ingresosRoutes)
router.use('/egresos', egresosRoutes)
router.use('/gastos-fijos', gastosFijosRoutes)
router.use('/resumen', resumenRoutes)

export default router
