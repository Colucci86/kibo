import { Fab, type FabProps } from '@mui/material'
import { Add } from '@mui/icons-material'

interface KiboFABProps extends Omit<FabProps, 'children'> {
  'aria-label'?: string
}

export function KiboFAB({
  color = 'primary',
  sx,
  'aria-label': ariaLabel = 'Agregar',
  ...rest
}: KiboFABProps) {
  return (
    <Fab
      color={color}
      aria-label={ariaLabel}
      sx={{
        position: 'fixed',
        right: { xs: 20, md: 32 },
        bottom: {
          xs: 'calc(88px + env(safe-area-inset-bottom))',
          md: 32,
        },
        zIndex: (theme) => theme.zIndex.speedDial,
        ...sx,
      }}
      {...rest}
    >
      <Add />
    </Fab>
  )
}
