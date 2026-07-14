export const NAV_ITEMS = [
  { path: '/ingresos', label: 'Ingresos', id: 'ingresos' },
  { path: '/egresos', label: 'Egresos', id: 'egresos' },
  { path: '/resumen', label: 'Resumen', id: 'resumen' },
  { path: '/gastos-fijos', label: 'Gastos Fijos', id: 'gastos-fijos' },
] as const

export type NavId = (typeof NAV_ITEMS)[number]['id']
