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
import type { Egreso, EgresoInput } from '../../types/api'
import { CATEGORIAS_EGRESO } from '../../types/categorias'
import {
  dateInputToIso,
  todayInputValue,
  toDateInputValue,
} from '../../utils/mes'
import { KiboModal } from '../KiboModal'

interface EgresoFormModalProps {
  open: boolean
  initial?: Egreso | null
  submitting?: boolean
  onClose: () => void
  onSubmit: (data: EgresoInput) => Promise<void> | void
}

function emptyForm(): EgresoInput {
  return {
    fecha: todayInputValue(),
    descripcion: '',
    monto: 0,
    categoria: CATEGORIAS_EGRESO[0],
    esImpulsivo: false,
    observacion: '',
  }
}

export function EgresoFormModal({
  open,
  initial,
  submitting = false,
  onClose,
  onSubmit,
}: EgresoFormModalProps) {
  const [form, setForm] = useState<EgresoInput>(emptyForm)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    if (initial) {
      setForm({
        fecha: toDateInputValue(initial.fecha),
        descripcion: initial.descripcion,
        monto: initial.monto,
        categoria: initial.categoria,
        esImpulsivo: initial.esImpulsivo,
        observacion: initial.observacion ?? '',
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
        esImpulsivo: form.esImpulsivo ?? false,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar')
    }
  }

  return (
    <KiboModal
      open={open}
      onClose={onClose}
      title={initial ? 'Editar egreso' : 'Nuevo egreso'}
      actions={
        <>
          <Button onClick={onClose} disabled={submitting}>
            Cancelar
          </Button>
          <Button
            variant="contained"
            color="error"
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
          <InputLabel id="egreso-cat">Categoría</InputLabel>
          <Select
            labelId="egreso-cat"
            label="Categoría"
            value={form.categoria}
            onChange={(e) =>
              setForm((f) => ({ ...f, categoria: e.target.value }))
            }
          >
            {CATEGORIAS_EGRESO.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControlLabel
          control={
            <Switch
              checked={Boolean(form.esImpulsivo)}
              onChange={(e) =>
                setForm((f) => ({ ...f, esImpulsivo: e.target.checked }))
              }
            />
          }
          label="Compra impulsiva"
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
