export const CATEGORIAS_INGRESO = [
  'Trabajo',
  'Ventas',
  'Freelance',
  'Otros',
] as const

export const CATEGORIAS_EGRESO = [
  'Hogar',
  'Comida',
  'Transporte',
  'Ocio',
  'Personal',
  'Otros',
] as const

export const CATEGORIAS_GASTO_FIJO = [
  'Servicios',
  'Suscripciones',
  'Alquiler',
  'Otros',
] as const

export const FRECUENCIAS_GASTO_FIJO = [
  'Mensual',
  'Bimestral',
  'Anual',
] as const

export type CategoriaIngreso = (typeof CATEGORIAS_INGRESO)[number]
export type CategoriaEgreso = (typeof CATEGORIAS_EGRESO)[number]
export type CategoriaGastoFijo = (typeof CATEGORIAS_GASTO_FIJO)[number]
export type FrecuenciaGastoFijo = (typeof FRECUENCIAS_GASTO_FIJO)[number]
