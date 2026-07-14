import {
  Box,
  Checkbox,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'
import { DeleteOutline, EditOutlined } from '@mui/icons-material'
import type { ReactNode } from 'react'
import { KiboCard } from './KiboCard'
import { MontoDisplay } from './MontoDisplay'
import { formatFecha } from '../utils/formatFecha'

interface MovimientoItemProps {
  titulo: string
  fecha: string | Date
  categoria: string
  monto: number
  variantColor: 'ingreso' | 'egreso'
  meta?: ReactNode
  medioPago?: 'virtual' | 'efectivo'
  diezPorCientoGuardado?: boolean
  onToggleDiezPorCiento?: () => void
  onEdit: () => void
  onDelete: () => void
}

export function MovimientoItem({
  titulo,
  fecha,
  categoria,
  monto,
  variantColor,
  meta,
  medioPago,
  diezPorCientoGuardado,
  onToggleDiezPorCiento,
  onEdit,
  onDelete,
}: MovimientoItemProps) {
  const diezPorCiento = monto * 0.1

  return (
    <KiboCard sx={{ mb: 1.5 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 2,
          alignItems: 'center',
        }}
      >
        {/* Checkbox para el 10% de ahorro guardado (solo para ingresos) */}
        {variantColor === 'ingreso' && onToggleDiezPorCiento && (
          <Tooltip title={diezPorCientoGuardado ? "10% Ahorrado y guardado" : "Separar 10% de Ahorro"}>
            <Checkbox
              checked={diezPorCientoGuardado || false}
              onChange={onToggleDiezPorCiento}
              color="success"
              sx={{ p: 0.5, mr: 0.5 }}
            />
          </Tooltip>
        )}

        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="subtitle1" noWrap>
            {titulo}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
            <Typography variant="caption" color="text.secondary">
              {formatFecha(fecha)}
            </Typography>
            <Chip label={categoria} size="small" variant="outlined" />
            {medioPago && (
              <Chip
                label={medioPago === 'virtual' ? 'Virtual' : 'Efectivo'}
                size="small"
                variant="outlined"
                color={medioPago === 'virtual' ? 'info' : 'default'}
                sx={{ textTransform: 'capitalize' }}
              />
            )}
            {meta}
          </Stack>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Stack alignItems="flex-end" sx={{ mr: 1 }}>
            <MontoDisplay
              valor={monto}
              variantColor={variantColor}
              conSigno
              sx={{ fontSize: '1.05rem', whiteSpace: 'nowrap', fontWeight: 600 }}
            />
            {variantColor === 'ingreso' && (
              <Typography
                variant="caption"
                sx={{
                  color: diezPorCientoGuardado ? 'success.main' : 'text.secondary',
                  fontSize: '0.75rem',
                  fontWeight: diezPorCientoGuardado ? 600 : 400
                }}
              >
                10%: <MontoDisplay valor={diezPorCiento} variantColor="ingreso" conSigno sx={{ display: 'inline', fontSize: 'inherit' }} />
              </Typography>
            )}
          </Stack>
          <IconButton aria-label="Editar" size="small" onClick={onEdit}>
            <EditOutlined fontSize="small" />
          </IconButton>
          <IconButton aria-label="Eliminar" size="small" onClick={onDelete}>
            <DeleteOutline fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </KiboCard>
  )
}
