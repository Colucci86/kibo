import { z } from 'zod'
import {
  CATEGORIAS_GASTO_FIJO,
  FRECUENCIAS_GASTO_FIJO,
} from '../types/categorias'

export const gastoFijoBodySchema = z.object({
  nombre: z.string().trim().min(1, 'El nombre es obligatorio'),
  monto: z.coerce.number().positive('El monto debe ser mayor a 0'),
  categoria: z.enum(CATEGORIAS_GASTO_FIJO),
  frecuencia: z.enum(FRECUENCIAS_GASTO_FIJO),
  vencimiento: z.coerce
    .number()
    .int()
    .min(1, 'El día debe ser entre 1 y 31')
    .max(31, 'El día debe ser entre 1 y 31'),
  pagadoEsteMes: z.boolean().optional().default(false),
  icono: z.string().trim().optional().nullable(),
})

export const gastoFijoUpdateSchema = gastoFijoBodySchema.partial()

export type GastoFijoBody = z.infer<typeof gastoFijoBodySchema>
export type GastoFijoUpdate = z.infer<typeof gastoFijoUpdateSchema>
