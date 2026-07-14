import { create } from 'zustand'
import { persist } from 'zustand/middleware'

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

function prefersDark(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      mesSeleccionado: mesActual(),
      darkMode: prefersDark(),
      sidebarCollapsed: false,
      setMesSeleccionado: (mes) => set({ mesSeleccionado: mes }),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
    }),
    {
      name: 'kibo-ui',
      partialize: (state) => ({
        mesSeleccionado: state.mesSeleccionado,
        darkMode: state.darkMode,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    },
  ),
)
