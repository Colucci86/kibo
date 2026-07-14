import { z } from 'zod'
import { CATEGORIAS_EGRESO } from '../types/categorias'

export const egresoQuerySchema = z.object({
  mes: z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Usá el formato YYYY-MM (mes 01–12)')
    .optional(),
  categoria: z.enum(CATEGORIAS_EGRESO).optional(),
})

export const egresoBodySchema = z.object({
  fecha: z.coerce.date(),
  descripcion: z.string().trim().min(1, 'La descripción es obligatoria'),
  monto: z.coerce.number().positive('El monto debe ser mayor a 0'),
  categoria: z.enum(CATEGORIAS_EGRESO),
  esImpulsivo: z.boolean().optional().default(false),
  observacion: z.string().trim().optional().nullable(),
})

export const egresoUpdateSchema = egresoBodySchema.partial()

export type EgresoBody = z.infer<typeof egresoBodySchema>
export type EgresoUpdate = z.infer<typeof egresoUpdateSchema>
