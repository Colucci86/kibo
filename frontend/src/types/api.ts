export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

export interface Ingreso {
  id: number
  fecha: string
  descripcion: string
  monto: number
  categoria: string
  observacion: string | null
  medioPago: 'virtual' | 'efectivo'
  diezPorCientoGuardado: boolean
  createdAt: string
  updatedAt: string
}

export interface Egreso {
  id: number
  fecha: string
  descripcion: string
  monto: number
  categoria: string
  esImpulsivo: boolean
  observacion: string | null
  createdAt: string
  updatedAt: string
}

export interface GastoFijo {
  id: number
  nombre: string
  monto: number
  categoria: string
  frecuencia: string
  vencimiento: number
  pagadoEsteMes: boolean
  icono: string | null
  createdAt: string
  updatedAt: string
}

export interface Resumen {
  mes: string
  totalIngresos: number
  totalEgresos: number
  saldo: number
  ahorroSugerido: number
  ahorroRealizado: number
  saldoDisponibleReal: number
  egresosPorCategoria: { categoria: string; total: number }[]
  categoriaMasCara: string | null
  mesConMasGastos: string | null
}

export type IngresoInput = {
  fecha: string
  descripcion: string
  monto: number
  categoria: string
  observacion?: string | null
  medioPago: 'virtual' | 'efectivo'
  diezPorCientoGuardado?: boolean
}

export type EgresoInput = {
  fecha: string
  descripcion: string
  monto: number
  categoria: string
  esImpulsivo?: boolean
  observacion?: string | null
}

export type GastoFijoInput = {
  nombre: string
  monto: number
  categoria: string
  frecuencia: string
  vencimiento: number
  pagadoEsteMes?: boolean
  icono?: string | null
}
