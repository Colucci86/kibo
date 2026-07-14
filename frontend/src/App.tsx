import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { AppLayout } from './components/layout/AppLayout'
import { IngresosPage } from './pages/IngresosPage'
import { EgresosPage } from './pages/EgresosPage'
import { ResumenPage } from './pages/ResumenPage'
import { GastosFijosPage } from './pages/GastosFijosPage'
import { getKiboTheme } from './theme'
import { kiboColors } from './theme/palette'
import { useUiStore } from './store/uiStore'

function App() {
  const darkMode = useUiStore((s) => s.darkMode)
  const theme = getKiboTheme(darkMode ? 'dark' : 'light')

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute(
        'content',
        darkMode ? kiboColors.backgroundDark : kiboColors.primary,
      )
    }
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate to="/ingresos" replace />} />
            <Route path="ingresos" element={<IngresosPage />} />
            <Route path="egresos" element={<EgresosPage />} />
            <Route path="resumen" element={<ResumenPage />} />
            <Route path="gastos-fijos" element={<GastosFijosPage />} />
            <Route path="*" element={<Navigate to="/ingresos" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
