import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { useTheme } from '@mui/material/styles'
import { Box, Typography } from '@mui/material'
import { formatMontoCompacto } from '../../utils/formatMonto'

// Paleta armónica alineada con la estética KIBO
const SLICE_COLORS = [
  '#2D6A4F',
  '#74C69D',
  '#D4A853',
  '#C0392B',
  '#6B5B95',
  '#1B3A4B',
  '#E07B39',
  '#4A9B7F',
]

interface CategoriaData {
  categoria: string
  total: number
}

interface CategoriasPieChartProps {
  data: CategoriaData[]
}

function KiboPieTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: { name: string; value: number }[]
}) {
  const theme = useTheme()
  if (!active || !payload?.length) return null
  const p = payload[0]

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 2,
        px: 2,
        py: 1.5,
        boxShadow: '0 4px 20px rgba(0,0,0,0.10)',
      }}
    >
      <Typography variant="body2" fontWeight={600}>
        {p?.name}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {formatMontoCompacto(p?.value ?? 0)}
      </Typography>
    </Box>
  )
}

export function CategoriasPieChart({ data }: CategoriasPieChartProps) {
  const total = data.reduce((acc, d) => acc + d.total, 0)

  return (
    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
      <ResponsiveContainer width={180} height={180}>
        <PieChart>
          <Pie
            data={data}
            dataKey="total"
            nameKey="categoria"
            cx="50%"
            cy="50%"
            innerRadius={48}
            outerRadius={80}
            paddingAngle={3}
            strokeWidth={0}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={SLICE_COLORS[i % SLICE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            content={(props) => (
              <KiboPieTooltip
                active={props.active}
                payload={
                  props.payload as unknown as
                    | { name: string; value: number }[]
                    | undefined
                }
              />
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Leyenda manual — más control visual que la default de Recharts */}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        {data.map((row, i) => {
          const pct = total > 0 ? Math.round((row.total / total) * 100) : 0
          return (
            <Box
              key={row.categoria}
              sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}
            >
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  flexShrink: 0,
                  bgcolor: SLICE_COLORS[i % SLICE_COLORS.length],
                }}
              />
              <Typography variant="body2" noWrap sx={{ flex: 1 }}>
                {row.categoria}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ flexShrink: 0 }}>
                {pct}%
              </Typography>
            </Box>
          )
        })}
      </Box>
    </Box>
  )
}
