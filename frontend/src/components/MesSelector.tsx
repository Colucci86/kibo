import { Box, IconButton, Typography } from '@mui/material'
import { ChevronLeft, ChevronRight } from '@mui/icons-material'
import { useUiStore } from '../store/uiStore'
import { formatMesLargo } from '../utils/formatFecha'
import { shiftMes } from '../utils/mes'

interface MesSelectorProps {
  /** Si false, solo muestra el mes sin controles (p. ej. gastos fijos) */
  navigable?: boolean
}

export function MesSelector({ navigable = true }: MesSelectorProps) {
  const mes = useUiStore((s) => s.mesSeleccionado)
  const setMes = useUiStore((s) => s.setMesSeleccionado)

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.5,
      }}
    >
      {navigable ? (
        <IconButton
          size="small"
          aria-label="Mes anterior"
          onClick={() => setMes(shiftMes(mes, -1))}
        >
          <ChevronLeft fontSize="small" />
        </IconButton>
      ) : null}
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ minWidth: navigable ? 120 : undefined, textAlign: 'center' }}
      >
        {formatMesLargo(mes)}
      </Typography>
      {navigable ? (
        <IconButton
          size="small"
          aria-label="Mes siguiente"
          onClick={() => setMes(shiftMes(mes, 1))}
        >
          <ChevronRight fontSize="small" />
        </IconButton>
      ) : null}
    </Box>
  )
}
