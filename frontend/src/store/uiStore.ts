import { create } from 'zustand'

interface UiState {
  mesSeleccionado: string
  darkMode: boolean
  sidebarCollapsed: boolean
  setMesSeleccionado: (mes: string) => void
  toggleDarkMode: () => void
  toggleSidebar: () => void
}

function mesActual(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}`
}

export const useUiStore = create<UiState>((set) => ({
  mesSeleccionado: mesActual(),
  darkMode: false,
  sidebarCollapsed: false,
  setMesSeleccionado: (mes) => set({ mesSeleccionado: mes }),
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
}))
