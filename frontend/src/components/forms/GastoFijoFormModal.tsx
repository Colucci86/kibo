import {
  Alert,
  Button,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
} from '@mui/material'
import { useEffect, useState } from 'react'
import type { GastoFijo, GastoFijoInput } from '../../types/api'
import {
  CATEGORIAS_GASTO_FIJO,
  FRECUENCIAS_GASTO_FIJO,
} from '../../types/categorias'
import { KiboModal } from '../KiboModal'

interface GastoFijoFormModalProps {
  open: boolean
  initial?: GastoFijo | null
  submitting?: boolean
  onClose: () => void
  onSubmit: (data: GastoFijoInput) => Promise<void> | void
}

function emptyForm(): GastoFijoInput {
  return {
    nombre: '',
    monto: 0,
    categoria: CATEGORIAS_GASTO_FIJO[0],
    frecuencia: FRECUENCIAS_GASTO_FIJO[0],
    vencimiento: 1,
    pagadoEsteMes: false,
    icono: null,
  }
}

export function GastoFijoFormModal({
  open,
  initial,
  submitting = false,
  onClose,
  onSubmit,
}: GastoFijoFormModalProps) {
  const [form, setForm] = useState<GastoFijoInput>(emptyForm)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    if (initial) {
      setForm({
        nombre: initial.nombre,
        monto: initial.monto,
        categoria: initial.categoria,
        frecuencia: initial.frecuencia,
        vencimiento: initial.vencimiento,
        pagadoEsteMes: initial.pagadoEsteMes,
        icono: initial.icono,
      })
    } else {
      setForm(emptyForm())
    }
    setError(null)
  }, [open, initial])

  async function handleSubmit() {
    if (!form.nombre.trim()) {
      setError('El nombre es obligatorio')
      return
    }
    if (!form.monto || form.monto <= 0) {
      setError('El monto debe ser mayor a 0')
      return
    }
    if (form.vencimiento < 1 || form.vencimiento > 31) {
      setError('El día de vencimiento debe ser entre 1 y 31')
      return
    }
    setError(null)
    try {
      await onSubmit({
        ...form,
        nombre: form.nombre.trim(),
        icono: form.icono?.trim() || null,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar')
    }
  }

  return (
    <KiboModal
      open={open}
      onClose={onClose}
      title={initial ? 'Editar gasto fijo' : 'Nuevo gasto fijo'}
      actions={
        <>
          <Button onClick={onClose} disabled={submitting}>
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={() => void handleSubmit()}
            disabled={submitting}
            sx={{ bgcolor: '#6B5B95', '&:hover': { bgcolor: '#5A4C80' } }}
          >
            Guardar
          </Button>
        </>
      }
    >
      <Stack spacing={2} sx={{ pt: 1 }}>
        {error ? <Alert severity="error">{error}</Alert> : null}
        <TextField
          label="Nombre"
          value={form.nombre}
          onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))}
          fullWidth
          required
        />
        <TextField
          label="Monto"
          type="number"
          value={form.monto || ''}
          onChange={(e) =>
            setForm((f) => ({ ...f, monto: Number(e.target.value) }))
          }
          fullWidth
          required
          inputProps={{ min: 0, step: 100 }}
        />
        <FormControl fullWidth>
          <InputLabel id="gf-cat">Categoría</InputLabel>
          <Select
            labelId="gf-cat"
            label="Categoría"
            value={form.categoria}
            onChange={(e) =>
              setForm((f) => ({ ...f, categoria: e.target.value }))
            }
          >
            {CATEGORIAS_GASTO_FIJO.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth>
          <InputLabel id="gf-freq">Frecuencia</InputLabel>
          <Select
            labelId="gf-freq"
            label="Frecuencia"
            value={form.frecuencia}
            onChange={(e) =>
              setForm((f) => ({ ...f, frecuencia: e.target.value }))
            }
          >
            {FRECUENCIAS_GASTO_FIJO.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="Día de vencimiento"
          type="number"
          value={form.vencimiento}
          onChange={(e) =>
            setForm((f) => ({ ...f, vencimiento: Number(e.target.value) }))
          }
          fullWidth
          required
          inputProps={{ min: 1, max: 31 }}
        />
        <FormControlLabel
          control={
            <Switch
              checked={Boolean(form.pagadoEsteMes)}
              onChange={(e) =>
                setForm((f) => ({ ...f, pagadoEsteMes: e.target.checked }))
              }
            />
          }
          label="Pagado este mes"
        />
      </Stack>
    </KiboModal>
  )
}
