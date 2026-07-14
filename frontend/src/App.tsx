import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Box, CircularProgress, CssBaseline, ThemeProvider } from '@mui/material'
import { AppLayout } from './components/layout/AppLayout'
import { KiboSnackbar } from './components/KiboSnackbar'
import { getKiboTheme } from './theme'
import { kiboColors } from './theme/palette'
import { useUiStore } from './store/uiStore'

const IngresosPage = lazy(() =>
  import('./pages/IngresosPage').then((m) => ({ default: m.IngresosPage })),
)
const EgresosPage = lazy(() =>
  import('./pages/EgresosPage').then((m) => ({ default: m.EgresosPage })),
)
const ResumenPage = lazy(() =>
  import('./pages/ResumenPage').then((m) => ({ default: m.ResumenPage })),
)
const GastosFijosPage = lazy(() =>
  import('./pages/GastosFijosPage').then((m) => ({ default: m.GastosFijosPage })),
)

function PageFallback() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        py: 10,
      }}
    >
      <CircularProgress size={32} />
    </Box>
  )
}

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
            <Route
              index
              element={<Navigate to="/ingresos" replace />}
            />
            <Route
              path="ingresos"
              element={
                <Suspense fallback={<PageFallback />}>
                  <IngresosPage />
                </Suspense>
              }
            />
            <Route
              path="egresos"
              element={
                <Suspense fallback={<PageFallback />}>
                  <EgresosPage />
                </Suspense>
              }
            />
            <Route
              path="resumen"
              element={
                <Suspense fallback={<PageFallback />}>
                  <ResumenPage />
                </Suspense>
              }
            />
            <Route
              path="gastos-fijos"
              element={
                <Suspense fallback={<PageFallback />}>
                  <GastosFijosPage />
                </Suspense>
              }
            />
            <Route path="*" element={<Navigate to="/ingresos" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <KiboSnackbar />
    </ThemeProvider>
  )
}

export default App
