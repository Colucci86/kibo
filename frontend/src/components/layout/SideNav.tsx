import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Menu,
  TrendingUp,
  TrendingDown,
  Insights,
  EventRepeat,
  Brightness4,
  Brightness7,
} from '@mui/icons-material'
import { NAV_ITEMS } from '../../types/nav'
import { useUiStore } from '../../store/uiStore'
import { kiboColors } from '../../theme/palette'

export const SIDEBAR_WIDTH = 240
export const SIDEBAR_COLLAPSED = 72

const ICONS = {
  ingresos: <TrendingUp />,
  egresos: <TrendingDown />,
  resumen: <Insights />,
  'gastos-fijos': <EventRepeat />,
} as const

const DARK_ICON = <Brightness4 fontSize="small" />
const LIGHT_ICON = <Brightness7 fontSize="small" />

const ACTIVE_COLORS: Record<string, string> = {
  ingresos: kiboColors.primary,
  egresos: kiboColors.error,
  resumen: kiboColors.resumen,
  'gastos-fijos': kiboColors.gastosFijos,
}

export function SideNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const collapsed = useUiStore((s) => s.sidebarCollapsed)
  const toggleSidebar = useUiStore((s) => s.toggleSidebar)
  const darkMode = useUiStore((s) => s.darkMode)
  const toggleDarkMode = useUiStore((s) => s.toggleDarkMode)
  const width = collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_WIDTH

  return (
    <Drawer
      variant="permanent"
      sx={{
        display: { xs: 'none', md: 'block' },
        width,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width,
          boxSizing: 'border-box',
          borderRight: 'none',
          bgcolor: 'background.paper',
          boxShadow: '4px 0 24px rgba(44, 44, 44, 0.04)',
          transition: 'width 0.2s ease',
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <Toolbar sx={{ justifyContent: collapsed ? 'center' : 'space-between', px: 1.5 }}>
        {!collapsed && (
          <Typography
            variant="h6"
            sx={{ color: 'primary.main', letterSpacing: '0.04em' }}
          >
            KIBO
          </Typography>
        )}
        <IconButton onClick={toggleSidebar} aria-label="Colapsar menú" size="small">
          <Menu />
        </IconButton>
      </Toolbar>

      <List sx={{ px: 1 }}>
        {NAV_ITEMS.map((item) => {
          const selected = location.pathname.startsWith(item.path)
          const activeColor = ACTIVE_COLORS[item.id] ?? kiboColors.primary
          return (
            <ListItemButton
              key={item.path}
              selected={selected}
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: '12px',
                mb: 0.5,
                justifyContent: collapsed ? 'center' : 'flex-start',
                '&.Mui-selected': {
                  bgcolor: `${activeColor}14`,
                  color: activeColor,
                  '& .MuiListItemIcon-root': { color: activeColor },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: collapsed ? 0 : 40,
                  justifyContent: 'center',
                  color: selected ? activeColor : 'text.secondary',
                }}
              >
                {ICONS[item.id]}
              </ListItemIcon>
              {!collapsed && <ListItemText primary={item.label} />}
            </ListItemButton>
          )
        })}
      </List>

      {/* — Toggle modo oscuro — */}
      <Box sx={{ mt: 'auto', p: 1.5 }}>
        <Tooltip title={darkMode ? 'Modo claro' : 'Modo oscuro'} placement="right">
          <IconButton
            onClick={toggleDarkMode}
            aria-label="Alternar modo oscuro"
            size="small"
            sx={{
              width: '100%',
              borderRadius: '12px',
              justifyContent: collapsed ? 'center' : 'flex-start',
              px: collapsed ? 0 : 1.5,
              color: 'text.secondary',
              '&:hover': { bgcolor: 'action.hover' },
            }}
          >
            {darkMode ? LIGHT_ICON : DARK_ICON}
            {!collapsed && (
              <Typography variant="body2" sx={{ ml: 1.5 }}>
                {darkMode ? 'Modo claro' : 'Modo oscuro'}
              </Typography>
            )}
          </IconButton>
        </Tooltip>

        {!collapsed && (
          <Typography
            variant="caption"
            color="text.secondary"
            display="block"
            sx={{ mt: 1.5, px: 0.5, lineHeight: 1.4 }}
          >
            Pequeños pasos, construyen grandes cambios.
          </Typography>
        )}
      </Box>
    </Drawer>
  )
}
