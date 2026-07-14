import type { Request, Response, NextFunction } from 'express'
import { ZodError, type ZodType } from 'zod'
import { AppError } from './errorHandler'

type RequestPart = 'body' | 'query' | 'params'

/** Valida body, query o params con Zod y reemplaza el valor parseado. */
export function validate(schema: ZodType, part: RequestPart = 'body') {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      const parsed = schema.parse(req[part])
      req[part] = parsed as typeof req[typeof part]
      next()
    } catch (err) {
      next(err)
    }
  }
}

export function isZodError(err: unknown): err is ZodError {
  return err instanceof ZodError
}

export { AppError }
