import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useTheme } from '@mui/material/styles'
import { Typography, Box } from '@mui/material'
import { kiboColors } from '../../theme/palette'
import { formatMontoCompacto } from '../../utils/formatMonto'

interface DataPoint {
  label: string
  ingresos: number
  egresos: number
}

interface IngresosEgresosChartProps {
  data: DataPoint[]
}

// Tooltip personalizado con estética KIBO
function KiboTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { name: string; value: number; color: string }[]
  label?: string
}) {
  const theme = useTheme()
  if (!active || !payload?.length) return null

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
      <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
        {label}
      </Typography>
      {payload.map((p) => (
        <Box key={p.name} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: p.color }} />
          <Typography variant="body2" sx={{ color: p.color, fontWeight: 600 }}>
            {formatMontoCompacto(p.value)}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {p.name}
          </Typography>
        </Box>
      ))}
    </Box>
  )
}

export function IngresosEgresosChart({ data }: IngresosEgresosChartProps) {
  const theme = useTheme()

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barCategoryGap="30%">
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={theme.palette.divider}
          vertical={false}
        />
        <XAxis
          dataKey="label"
          tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={formatMontoCompacto}
          width={72}
        />
        <Tooltip
          content={(props) => (
            <KiboTooltip
              active={props.active}
              payload={
                props.payload as unknown as
                  | { name: string; value: number; color: string }[]
                  | undefined
              }
              label={typeof props.label === 'string' ? props.label : undefined}
            />
          )}
          cursor={{ fill: `${theme.palette.primary.main}08` }}
        />
        <Bar dataKey="ingresos" name="Ingresos" radius={[6, 6, 0, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={kiboColors.primary} />
          ))}
        </Bar>
        <Bar dataKey="egresos" name="Egresos" radius={[6, 6, 0, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={kiboColors.error} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
