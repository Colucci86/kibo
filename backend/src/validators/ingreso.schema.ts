import { z } from 'zod'
import { CATEGORIAS_INGRESO } from '../types/categorias'

const mesString = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Usá el formato YYYY-MM (mes 01–12)')

export const mesQuerySchema = z.object({
  mes: mesString.optional(),
})

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
})

export const ingresoBodySchema = z.object({
  fecha: z.coerce.date(),
  descripcion: z.string().trim().min(1, 'La descripción es obligatoria'),
  monto: z.coerce.number().positive('El monto debe ser mayor a 0'),
  categoria: z.enum(CATEGORIAS_INGRESO),
  observacion: z.string().trim().optional().nullable(),
  medioPago: z.enum(['virtual', 'efectivo']).default('virtual'),
  diezPorCientoGuardado: z.boolean().default(false),
})

export const ingresoUpdateSchema = ingresoBodySchema.partial()

export type IngresoBody = z.infer<typeof ingresoBodySchema>
export type IngresoUpdate = z.infer<typeof ingresoUpdateSchema>
