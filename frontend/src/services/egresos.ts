import type { Egreso, EgresoInput } from '../types/api'
import type { CategoriaEgreso } from '../types/categorias'
import { apiRequest } from './apiClient'

export function listEgresos(
  mes?: string,
  categoria?: CategoriaEgreso | '',
): Promise<Egreso[]> {
  return apiRequest<Egreso[]>('/egresos', {
    params: { mes, categoria: categoria || undefined },
  })
}

export function createEgreso(data: EgresoInput): Promise<Egreso> {
  return apiRequest<Egreso>('/egresos', { method: 'POST', body: data })
}

export function updateEgreso(
  id: number,
  data: Partial<EgresoInput>,
): Promise<Egreso> {
  return apiRequest<Egreso>(`/egresos/${id}`, { method: 'PUT', body: data })
}

export function deleteEgreso(id: number): Promise<null> {
  return apiRequest<null>(`/egresos/${id}`, { method: 'DELETE' })
}
