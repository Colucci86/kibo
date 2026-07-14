import {
  Alert,
  Box,
  CircularProgress,
  Typography,
} from '@mui/material'
import type { ReactNode } from 'react'
import { KiboCard } from './KiboCard'

interface StateBlockProps {
  message?: string
}

export function LoadingBlock({ message = 'Cargando…' }: StateBlockProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 1.5,
        py: 6,
      }}
    >
      <CircularProgress size={32} />
      <Typography variant="body2" color="text.secondary">
        {message}
      </Typography>
    </Box>
  )
}

export function ErrorBlock({ message }: { message: string }) {
  return (
    <Alert severity="error" sx={{ borderRadius: '12px' }}>
      {message}
    </Alert>
  )
}

export function EmptyBlock({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  return (
    <KiboCard>
      <Typography variant="subtitle1" gutterBottom>
        {title}
      </Typography>
      {description ? (
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      ) : null}
    </KiboCard>
  )
}

export function TotalBanner({
  label,
  children,
  accent,
}: {
  label: string
  children: ReactNode
  accent: string
}) {
  return (
    <KiboCard
      sx={{
        mb: 2,
        borderLeft: `4px solid ${accent}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 2,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Box sx={{ fontSize: '1.35rem' }}>{children}</Box>
    </KiboCard>
  )
}
