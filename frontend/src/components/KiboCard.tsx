import { Paper, type PaperProps } from '@mui/material'
import type { ReactNode } from 'react'

interface KiboCardProps extends Omit<PaperProps, 'children'> {
  children: ReactNode
}

export function KiboCard({ children, sx, elevation = 0, ...rest }: KiboCardProps) {
  return (
    <Paper
      elevation={elevation}
      sx={{
        borderRadius: '16px',
        p: 2.5,
        boxShadow: '0 4px 20px rgba(44, 44, 44, 0.06)',
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Paper>
  )
}
