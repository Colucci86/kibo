import { Box, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { MesSelector } from './MesSelector'

interface PageHeaderProps {
  title: string
  accent: string
  icon: ReactNode
  showMes?: boolean
  mesNavigable?: boolean
  actions?: ReactNode
}

export function PageHeader({
  title,
  accent,
  icon,
  showMes = true,
  mesNavigable = true,
  actions,
}: PageHeaderProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 2,
        mb: 3,
        flexWrap: 'wrap',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            bgcolor: `${accent}22`,
            color: accent,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
        <Box>
          <Typography variant="h5" sx={{ color: accent, lineHeight: 1.2 }}>
            {title}
          </Typography>
          {showMes ? <MesSelector navigable={mesNavigable} /> : null}
        </Box>
      </Box>
      {actions}
    </Box>
  )
}
