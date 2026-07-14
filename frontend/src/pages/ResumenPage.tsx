import { lazy, Suspense } from 'react'
import {
  Box,
  CircularProgress,
  Divider,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material'
import { Insights } from '@mui/icons-material'
import { motion, type Variants } from 'framer-motion'
import { PageHeader } from '../components/PageHeader'
import { KiboCard } from '../components/KiboCard'
import { MontoDisplay } from '../components/MontoDisplay'
import {
  EmptyBlock,
  ErrorBlock,
  LoadingBlock,
} from '../components/StateBlocks'

const IngresosEgresosChart = lazy(() =>
  import('../components/charts/IngresosEgresosChart').then((m) => ({
    default: m.IngresosEgresosChart,
  })),
)
const CategoriasPieChart = lazy(() =>
  import('../components/charts/CategoriasPieChart').then((m) => ({
    default: m.CategoriasPieChart,
  })),
)

import { useAsyncResource } from '../hooks/useAsyncResource'
import { useUiStore } from '../store/uiStore'
import { getResumen } from '../services/resumen'
import { kiboColors } from '../theme/palette'
import { formatMesLargo } from '../utils/formatFecha'
import { shiftMes } from '../utils/mes'

function ChartFallback() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
      <CircularProgress size={28} />
    </Box>
  )
}

// Variantes de animación para cards individuales
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: 'easeOut' as const, delay: i * 0.07 },
  }),
}

function AnimatedCard({ children, index, sx }: {
  children: React.ReactNode
  index: number
  sx?: object
}) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
    >
      <KiboCard sx={sx}>{children}</KiboCard>
    </motion.div>
  )
}

export function ResumenPage() {
  const mes = useUiStore((s) => s.mesSeleccionado)
  const { data, loading, error } = useAsyncResource(() => getResumen(mes), [mes])

  // Cargamos el mes anterior para construir el BarChart comparativo
  const mesPrevio = shiftMes(mes, -1)
  const { data: dataPrevio } = useAsyncResource(
    () => getResumen(mesPrevio),
    [mesPrevio],
  )

  const maxCategoria =
    data?.egresosPorCategoria.reduce((m, c) => Math.max(m, c.total), 0) ?? 0

  // Datos para el BarChart: mes anterior vs mes actual
  const barData = [
    {
      label: formatMesLargo(mesPrevio).split(' ')[0] ?? mesPrevio,
      ingresos: dataPrevio?.totalIngresos ?? 0,
      egresos: dataPrevio?.totalEgresos ?? 0,
    },
    {
      label: formatMesLargo(mes).split(' ')[0] ?? mes,
      ingresos: data?.totalIngresos ?? 0,
      egresos: data?.totalEgresos ?? 0,
    },
  ]

  const tieneGraficoCategorias =
    data?.egresosPorCategoria && data.egresosPorCategoria.length > 0

  return (
    <Box>
      <PageHeader
        title="RESUMEN"
        accent={kiboColors.resumen}
        icon={<Insights />}
      />

      {loading ? <LoadingBlock /> : null}
      {!loading && error ? <ErrorBlock message={error} /> : null}

      {!loading && !error && data ? (
        <Stack spacing={2}>
          {/* — Grilla de Saldos Principales — */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: 2,
            }}
          >
            <AnimatedCard index={0} sx={{ borderLeft: `4px solid ${data.saldoDisponibleReal >= 0 ? kiboColors.primary : kiboColors.error}` }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Saldo Disponible Real (libre de ahorro)
              </Typography>
              <MontoDisplay
                valor={data.saldoDisponibleReal}
                variantColor={data.saldoDisponibleReal >= 0 ? 'ingreso' : 'egreso'}
                conSigno
                sx={{ fontSize: '1.75rem' }}
              />
            </AnimatedCard>

            <AnimatedCard index={1} sx={{ borderLeft: `4px solid #2E7D32` }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Ahorro Apartado del Mes (10%)
              </Typography>
              <MontoDisplay
                valor={data.ahorroRealizado}
                variantColor="ingreso"
                sx={{ fontSize: '1.75rem', color: '#2E7D32' }}
              />
            </AnimatedCard>
          </Box>

          {/* — Ingresos / Egresos / Ahorro Sugerido — */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' },
              gap: 2,
            }}
          >
            <AnimatedCard index={2}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Ingresos totales
              </Typography>
              <MontoDisplay
                valor={data.totalIngresos}
                variantColor="ingreso"
                sx={{ fontSize: '1.25rem' }}
              />
            </AnimatedCard>
            <AnimatedCard index={3}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Egresos totales
              </Typography>
              <MontoDisplay
                valor={data.totalEgresos}
                variantColor="egreso"
                sx={{ fontSize: '1.25rem' }}
              />
            </AnimatedCard>
            <AnimatedCard index={4}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Ahorro sugerido (20% Kakeibo)
              </Typography>
              <MontoDisplay
                valor={data.ahorroSugerido}
                sx={{ fontSize: '1.25rem', color: kiboColors.accent }}
              />
            </AnimatedCard>
          </Box>

          {/* — Gráfico comparativo mensual (Recharts BarChart) — */}
          <motion.div custom={4} variants={cardVariants} initial="hidden" animate="visible">
            <KiboCard>
              <Typography variant="subtitle1" gutterBottom fontWeight={600}>
                Ingresos vs Egresos
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 2 }}>
                Comparando {formatMesLargo(mesPrevio)} → {formatMesLargo(mes)}
              </Typography>
              <Suspense fallback={<ChartFallback />}>
                <IngresosEgresosChart data={barData} />
              </Suspense>
              {/* Leyenda manual */}
              <Box sx={{ display: 'flex', gap: 3, mt: 1.5, justifyContent: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: kiboColors.primary }} />
                  <Typography variant="caption" color="text.secondary">Ingresos</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: kiboColors.error }} />
                  <Typography variant="caption" color="text.secondary">Egresos</Typography>
                </Box>
              </Box>
            </KiboCard>
          </motion.div>

          {/* — Gráfico de dona por categorías (Recharts PieChart) — */}
          {tieneGraficoCategorias && (
            <motion.div custom={5} variants={cardVariants} initial="hidden" animate="visible">
              <KiboCard>
                <Typography variant="subtitle1" gutterBottom fontWeight={600}>
                  Gastos por categoría
                </Typography>
                <Suspense fallback={<ChartFallback />}>
                  <CategoriasPieChart data={data.egresosPorCategoria} />
                </Suspense>
              </KiboCard>
            </motion.div>
          )}

          {/* — Barras de categorías (vista alternativa con progress bars) — */}
          {!tieneGraficoCategorias && (
            <AnimatedCard index={5}>
              <Typography variant="subtitle1" gutterBottom>
                Egresos por categoría
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Todavía no hay egresos este mes.
              </Typography>
            </AnimatedCard>
          )}

          {tieneGraficoCategorias && (
            <motion.div custom={6} variants={cardVariants} initial="hidden" animate="visible">
              <KiboCard>
                <Typography variant="subtitle1" gutterBottom fontWeight={600}>
                  Detalle por categoría
                </Typography>
                <Stack spacing={1.5} sx={{ mt: 1 }}>
                  {data.egresosPorCategoria.map((row) => {
                    const pct =
                      maxCategoria > 0 ? (row.total / maxCategoria) * 100 : 0
                    return (
                      <Box key={row.categoria}>
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            mb: 0.5,
                          }}
                        >
                          <Typography variant="body2">{row.categoria}</Typography>
                          <MontoDisplay
                            valor={row.total}
                            variantColor="egreso"
                            sx={{ fontSize: '0.9rem' }}
                          />
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={pct}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            bgcolor: `${kiboColors.error}18`,
                            '& .MuiLinearProgress-bar': {
                              bgcolor: kiboColors.error,
                              borderRadius: 4,
                            },
                          }}
                        />
                      </Box>
                    )
                  })}
                </Stack>
              </KiboCard>
            </motion.div>
          )}

          {/* — Indicadores — */}
          <motion.div custom={7} variants={cardVariants} initial="hidden" animate="visible">
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                gap: 2,
              }}
            >
              <KiboCard>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Categoría más cara
                </Typography>
                <Typography variant="subtitle1" fontWeight={600}>
                  {data.categoriaMasCara ?? '—'}
                </Typography>
              </KiboCard>
              <KiboCard>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Mes con más gastos
                </Typography>
                <Typography variant="subtitle1" fontWeight={600}>
                  {data.mesConMasGastos
                    ? formatMesLargo(data.mesConMasGastos)
                    : '—'}
                </Typography>
              </KiboCard>
            </Box>
          </motion.div>

          <Divider sx={{ my: 1, opacity: 0.4 }} />
          <Typography
            variant="caption"
            color="text.secondary"
            align="center"
            display="block"
            sx={{ pb: 1 }}
          >
            小さな一歩が、大きな変化を生む。 — Pequeños pasos, grandes cambios.
          </Typography>
        </Stack>
      ) : null}

      {!loading && !error && !data ? (
        <EmptyBlock title="Sin datos de resumen" />
      ) : null}
    </Box>
  )
}
