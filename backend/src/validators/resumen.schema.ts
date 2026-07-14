import { z } from 'zod'

export const resumenQuerySchema = z.object({
  mes: z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Usá el formato YYYY-MM (mes 01–12)')
    .optional(),
})
