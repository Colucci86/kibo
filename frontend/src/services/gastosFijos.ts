import type { GastoFijo, GastoFijoInput } from '../types/api'
import { apiRequest } from './apiClient'

export function listGastosFijos(): Promise<GastoFijo[]> {
  return apiRequest<GastoFijo[]>('/gastos-fijos')
}

export function createGastoFijo(data: GastoFijoInput): Promise<GastoFijo> {
  return apiRequest<GastoFijo>('/gastos-fijos', { method: 'POST', body: data })
}

export function updateGastoFijo(
  id: number,
  data: Partial<GastoFijoInput>,
): Promise<GastoFijo> {
  return apiRequest<GastoFijo>(`/gastos-fijos/${id}`, {
    method: 'PUT',
    body: data,
  })
}

export function deleteGastoFijo(id: number): Promise<null> {
  return apiRequest<null>(`/gastos-fijos/${id}`, { method: 'DELETE' })
}

export function togglePagarGastoFijo(id: number): Promise<GastoFijo> {
  return apiRequest<GastoFijo>(`/gastos-fijos/${id}/pagar`, {
    method: 'PATCH',
  })
}
