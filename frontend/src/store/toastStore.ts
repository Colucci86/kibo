import { create } from 'zustand'

export type ToastSeverity = 'success' | 'error' | 'info'

interface ToastState {
  open: boolean
  message: string
  severity: ToastSeverity
  notify: (message: string, severity?: ToastSeverity) => void
  success: (message: string) => void
  error: (message: string) => void
  close: () => void
}

export const useToastStore = create<ToastState>((set) => ({
  open: false,
  message: '',
  severity: 'info',
  notify: (message, severity = 'info') =>
    set({ open: true, message, severity }),
  success: (message) => set({ open: true, message, severity: 'success' }),
  error: (message) => set({ open: true, message, severity: 'error' }),
  close: () => set({ open: false }),
}))
