import { useState } from 'react'
import {
  Box,
  Chip,
  IconButton,
  Stack,
  Switch,
  Typography,
} from '@mui/material'
import { EventRepeat, DeleteOutline, EditOutlined } from '@mui/icons-material'
import { PageHeader } from '../components/PageHeader'
import { KiboFAB } from '../components/KiboFAB'
import { KiboCard } from '../components/KiboCard'
import { MontoDisplay } from '../components/MontoDisplay'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { GastoFijoFormModal } from '../components/forms/GastoFijoFormModal'
import {
  EmptyBlock,
  ErrorBlock,
  LoadingBlock,
  TotalBanner,
} from '../components/StateBlocks'
import { useAsyncResource } from '../hooks/useAsyncResource'
import { useToastStore } from '../store/toastStore'
import { kiboColors } from '../theme/palette'
import type { GastoFijo, GastoFijoInput } from '../types/api'
import {
  createGastoFijo,
  deleteGastoFijo,
  listGastosFijos,
  togglePagarGastoFijo,
  updateGastoFijo,
} from '../services/gastosFijos'

export function GastosFijosPage() {
  const toast = useToastStore()
  const { data, loading, error, reload } = useAsyncResource(
    () => listGastosFijos(),
    [],
  )

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<GastoFijo | null>(null)
  const [deleting, setDeleting] = useState<GastoFijo | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [togglingId, setTogglingId] = useState<number | null>(null)

  const items = [...(data ?? [])].sort((a, b) => a.vencimiento - b.vencimiento)
  const total = items.reduce((acc, item) => acc + item.monto, 0)
  const pendientes = items.filter((i) => !i.pagadoEsteMes).length

  function openCreate() {
    setEditing(null)
    setModalOpen(true)
  }

  function openEdit(item: GastoFijo) {
    setEditing(item)
    setModalOpen(true)
  }

  async function handleSubmit(payload: GastoFijoInput) {
    setSubmitting(true)
    try {
      if (editing) {
        await updateGastoFijo(editing.id, payload)
        toast.success('Gasto fijo actualizado')
      } else {
        await createGastoFijo(payload)
        toast.success('Gasto fijo creado')
      }
      setModalOpen(false)
      setEditing(null)
      await reload()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No se pudo guardar')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete() {
    if (!deleting) return
    setSubmitting(true)
    try {
      await deleteGastoFijo(deleting.id)
      setDeleting(null)
      toast.success('Gasto fijo eliminado')
      await reload()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No se pudo eliminar')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleToggle(item: GastoFijo) {
    setTogglingId(item.id)
    try {
      const updated = await togglePagarGastoFijo(item.id)
      toast.success(
        updated.pagadoEsteMes
          ? `${item.nombre} marcado como pagado`
          : `${item.nombre} marcado como pendiente`,
      )
      await reload()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No se pudo actualizar el pago')
    } finally {
      setTogglingId(null)
    }
  }

  return (
    <Box>
      <PageHeader
        title="GASTOS FIJOS"
        accent={kiboColors.gastosFijos}
        icon={<EventRepeat />}
        mesNavigable={false}
      />

      {loading ? <LoadingBlock /> : null}
      {!loading && error ? <ErrorBlock message={error} /> : null}

      {!loading && !error ? (
        <>
          <TotalBanner label="Compromiso mensual" accent={kiboColors.gastosFijos}>
            <Box sx={{ textAlign: 'right' }}>
              <MontoDisplay valor={total} />
              <Typography variant="caption" color="text.secondary" display="block">
                {pendientes === 0
                  ? 'Todo pagado este mes'
                  : `${pendientes} pendiente${pendientes === 1 ? '' : 's'}`}
              </Typography>
            </Box>
          </TotalBanner>

          {items.length === 0 ? (
            <EmptyBlock
              title="Sin gastos fijos"
              description="Sumá alquiler, servicios y suscripciones para no olvidar vencimientos."
            />
          ) : (
            items.map((item) => (
              <KiboCard key={item.id} sx={{ mb: 1.5 }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 2,
                    alignItems: 'flex-start',
                  }}
                >
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography variant="subtitle1">{item.nombre}</Typography>
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      flexWrap="wrap"
                      useFlexGap
                    >
                      <Chip label={item.categoria} size="small" variant="outlined" />
                      <Chip label={item.frecuencia} size="small" variant="outlined" />
                      <Typography variant="caption" color="text.secondary">
                        Vence día {item.vencimiento}
                      </Typography>
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 1 }}>
                      <Switch
                        size="small"
                        checked={item.pagadoEsteMes}
                        disabled={togglingId === item.id}
                        onChange={() => void handleToggle(item)}
                        inputProps={{ 'aria-label': 'Pagado este mes' }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {item.pagadoEsteMes ? 'Pagado' : 'Pendiente'}
                      </Typography>
                    </Stack>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <MontoDisplay
                      valor={item.monto}
                      sx={{ fontSize: '1.05rem', whiteSpace: 'nowrap' }}
                    />
                    <IconButton
                      aria-label="Editar"
                      size="small"
                      onClick={() => openEdit(item)}
                    >
                      <EditOutlined fontSize="small" />
                    </IconButton>
                    <IconButton
                      aria-label="Eliminar"
                      size="small"
                      onClick={() => setDeleting(item)}
                    >
                      <DeleteOutline fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </KiboCard>
            ))
          )}
        </>
      ) : null}

      <KiboFAB
        aria-label="Agregar gasto fijo"
        onClick={openCreate}
        sx={{
          bgcolor: kiboColors.gastosFijos,
          '&:hover': { bgcolor: '#5A4C80' },
        }}
      />

      <GastoFijoFormModal
        open={modalOpen}
        initial={editing}
        submitting={submitting}
        onClose={() => {
          setModalOpen(false)
          setEditing(null)
        }}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Eliminar gasto fijo"
        message={
          deleting
            ? `¿Eliminar “${deleting.nombre}”? Esta acción no se puede deshacer.`
            : ''
        }
        loading={submitting}
        onClose={() => setDeleting(null)}
        onConfirm={() => void handleDelete()}
      />
    </Box>
  )
}
