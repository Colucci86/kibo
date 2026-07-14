import type { Resumen } from '../types/api'
import { apiRequest } from './apiClient'

export function getResumen(mes?: string): Promise<Resumen> {
  return apiRequest<Resumen>('/resumen', { params: { mes } })
}
