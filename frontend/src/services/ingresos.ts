import type { Ingreso, IngresoInput } from '../types/api'
import { apiRequest } from './apiClient'

export function listIngresos(mes?: string): Promise<Ingreso[]> {
  return apiRequest<Ingreso[]>('/ingresos', { params: { mes } })
}

export function createIngreso(data: IngresoInput): Promise<Ingreso> {
  return apiRequest<Ingreso>('/ingresos', { method: 'POST', body: data })
}

export function updateIngreso(
  id: number,
  data: Partial<IngresoInput>,
): Promise<Ingreso> {
  return apiRequest<Ingreso>(`/ingresos/${id}`, { method: 'PUT', body: data })
}

export function deleteIngreso(id: number): Promise<null> {
  return apiRequest<null>(`/ingresos/${id}`, { method: 'DELETE' })
}
