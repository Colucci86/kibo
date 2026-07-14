import {
  BottomNavigation,
  BottomNavigationAction,
  Paper,
} from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  TrendingUp,
  TrendingDown,
  Insights,
  EventRepeat,
} from '@mui/icons-material'
import { NAV_ITEMS } from '../../types/nav'
import { kiboColors } from '../../theme/palette'

const ICONS = {
  ingresos: <TrendingUp />,
  egresos: <TrendingDown />,
  resumen: <Insights />,
  'gastos-fijos': <EventRepeat />,
} as const

const ACTIVE_COLORS: Record<string, string> = {
  ingresos: kiboColors.primary,
  egresos: kiboColors.error,
  resumen: kiboColors.resumen,
  'gastos-fijos': kiboColors.gastosFijos,
}

export function BottomNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const current = NAV_ITEMS.find((item) => location.pathname.startsWith(item.path))
  const value = current?.path ?? '/ingresos'

  return (
    <Paper
      elevation={8}
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        display: { xs: 'block', md: 'none' },
        borderRadius: '16px 16px 0 0',
        overflow: 'hidden',
        zIndex: (theme) => theme.zIndex.appBar,
        pb: 'env(safe-area-inset-bottom)',
      }}
    >
      <BottomNavigation
        showLabels
        value={value}
        onChange={(_e, newValue: string) => {
          navigate(newValue)
        }}
        sx={{
          bgcolor: 'background.paper',
          minHeight: 64,
          '& .MuiBottomNavigationAction-root': {
            minWidth: 0,
            py: 1,
          },
          '& .Mui-selected': {
            color: ACTIVE_COLORS[current?.id ?? 'ingresos'],
          },
        }}
      >
        {NAV_ITEMS.map((item) => (
          <BottomNavigationAction
            key={item.path}
            label={item.label}
            value={item.path}
            icon={ICONS[item.id]}
          />
        ))}
      </BottomNavigation>
    </Paper>
  )
}
