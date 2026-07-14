import { Typography, type TypographyProps } from '@mui/material'
import { formatMonto, formatMontoConSigno } from '../utils/formatMonto'
import { kiboColors } from '../theme/palette'

type MontoVariant = 'ingreso' | 'egreso' | 'neutro'

interface MontoDisplayProps extends Omit<TypographyProps, 'children' | 'color'> {
  valor: number
  variantColor?: MontoVariant
  conSigno?: boolean
}

function resolveColor(variant: MontoVariant): string {
  if (variant === 'ingreso') return kiboColors.primary
  if (variant === 'egreso') return kiboColors.error
  return 'inherit'
}

export function MontoDisplay({
  valor,
  variantColor = 'neutro',
  conSigno = false,
  sx,
  ...rest
}: MontoDisplayProps) {
  const text = conSigno
    ? formatMontoConSigno(valor, variantColor)
    : formatMonto(valor)

  return (
    <Typography
      component="span"
      sx={{
        fontFamily: '"Inter", system-ui, sans-serif',
        fontWeight: 600,
        color: resolveColor(variantColor),
        letterSpacing: '-0.02em',
        ...sx,
      }}
      {...rest}
    >
      {text}
    </Typography>
  )
}
