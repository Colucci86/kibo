import { AppBar, IconButton, Toolbar, Typography } from '@mui/material'
import { Brightness4, Brightness7 } from '@mui/icons-material'
import { useUiStore } from '../../store/uiStore'

const DARK_ICON = <Brightness4 fontSize="small" />
const LIGHT_ICON = <Brightness7 fontSize="small" />

/** Barra superior visible solo en mobile (xs/sm) con título y toggle de tema */
export function TopBar() {
  const darkMode = useUiStore((s) => s.darkMode)
  const toggleDarkMode = useUiStore((s) => s.toggleDarkMode)

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        display: { xs: 'flex', md: 'none' },
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
        color: 'text.primary',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', minHeight: 56 }}>
        <Typography
          variant="h6"
          sx={{ color: 'primary.main', letterSpacing: '0.06em', fontWeight: 700 }}
        >
          KIBO
        </Typography>
        <IconButton
          onClick={toggleDarkMode}
          aria-label="Alternar modo oscuro"
          size="small"
          color="inherit"
        >
          {darkMode ? LIGHT_ICON : DARK_ICON}
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}
