import {
  Alert,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Stack,
  Switch,
  TextField,
} from '@mui/material'
import { useEffect, useState } from 'react'
import type { Ingreso, IngresoInput } from '../../types/api'
import { CATEGORIAS_INGRESO } from '../../types/categorias'
import {
  dateInputToIso,
  todayInputValue,
  toDateInputValue,
} from '../../utils/mes'
import { KiboModal } from '../KiboModal'

interface IngresoFormModalProps {
  open: boolean
  initial?: Ingreso | null
  submitting?: boolean
  onClose: () => void
  onSubmit: (data: IngresoInput) => Promise<void> | void
}

function emptyForm(): IngresoInput {
  return {
    fecha: todayInputValue(),
    descripcion: '',
    monto: 0,
    categoria: CATEGORIAS_INGRESO[0],
    observacion: '',
    medioPago: 'virtual',
    diezPorCientoGuardado: false,
  }
}

export function IngresoFormModal({
  open,
  initial,
  submitting = false,
  onClose,
  onSubmit,
}: IngresoFormModalProps) {
  const [form, setForm] = useState<IngresoInput>(emptyForm)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    if (initial) {
      setForm({
        fecha: toDateInputValue(initial.fecha),
        descripcion: initial.descripcion,
        monto: initial.monto,
        categoria: initial.categoria,
        observacion: initial.observacion ?? '',
        medioPago: initial.medioPago ?? 'virtual',
        diezPorCientoGuardado: initial.diezPorCientoGuardado ?? false,
      })
    } else {
      setForm(emptyForm())
    }
    setError(null)
  }, [open, initial])

  async function handleSubmit() {
    if (!form.descripcion.trim()) {
      setError('La descripción es obligatoria')
      return
    }
    if (!form.monto || form.monto <= 0) {
      setError('El monto debe ser mayor a 0')
      return
    }
    setError(null)
    try {
      await onSubmit({
        ...form,
        fecha: dateInputToIso(form.fecha),
        descripcion: form.descripcion.trim(),
        observacion: form.observacion?.trim() || null,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar')
    }
  }

  return (
    <KiboModal
      open={open}
      onClose={onClose}
      title={initial ? 'Editar ingreso' : 'Nuevo ingreso'}
      actions={
        <>
          <Button onClick={onClose} disabled={submitting}>
            Cancelar
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={() => void handleSubmit()}
            disabled={submitting}
          >
            Guardar
          </Button>
        </>
      }
    >
      <Stack spacing={2} sx={{ pt: 1 }}>
        {error ? <Alert severity="error">{error}</Alert> : null}
        <TextField
          label="Fecha"
          type="date"
          value={form.fecha}
          onChange={(e) => setForm((f) => ({ ...f, fecha: e.target.value }))}
          InputLabelProps={{ shrink: true }}
          fullWidth
        />
        <TextField
          label="Descripción"
          value={form.descripcion}
          onChange={(e) =>
            setForm((f) => ({ ...f, descripcion: e.target.value }))
          }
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
          <InputLabel id="ingreso-cat">Categoría</InputLabel>
          <Select
            labelId="ingreso-cat"
            label="Categoría"
            value={form.categoria}
            onChange={(e) =>
              setForm((f) => ({ ...f, categoria: e.target.value }))
            }
          >
            {CATEGORIAS_INGRESO.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl component="fieldset">
          <FormLabel component="legend" sx={{ fontSize: '0.875rem' }}>Tipo de Ingreso</FormLabel>
          <RadioGroup
            row
            value={form.medioPago}
            onChange={(e) =>
              setForm((f) => ({ ...f, medioPago: e.target.value as 'virtual' | 'efectivo' }))
            }
          >
            <FormControlLabel value="virtual" control={<Radio size="small" />} label="Virtual / Banco" />
            <FormControlLabel value="efectivo" control={<Radio size="small" />} label="Efectivo" />
          </RadioGroup>
        </FormControl>

        <FormControlLabel
          control={
            <Switch
              checked={form.diezPorCientoGuardado || false}
              onChange={(e) =>
                setForm((f) => ({ ...f, diezPorCientoGuardado: e.target.checked }))
              }
              color="success"
            />
          }
          label="Separé y guardé el 10% de ahorro"
        />

        <TextField
          label="Observación"
          value={form.observacion ?? ''}
          onChange={(e) =>
            setForm((f) => ({ ...f, observacion: e.target.value }))
          }
          fullWidth
          multiline
          minRows={2}
        />
      </Stack>
    </KiboModal>
  )
}
