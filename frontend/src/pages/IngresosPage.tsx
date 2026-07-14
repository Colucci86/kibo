import { useState } from 'react'
import { TrendingUp } from '@mui/icons-material'
import { Box, Stack, FormControl, InputLabel, Select, MenuItem } from '@mui/material'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { PageHeader } from '../components/PageHeader'
import { KiboFAB } from '../components/KiboFAB'
import { MontoDisplay } from '../components/MontoDisplay'
import { MovimientoItem } from '../components/MovimientoItem'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { IngresoFormModal } from '../components/forms/IngresoFormModal'
import {
  EmptyBlock,
  ErrorBlock,
  LoadingBlock,
  TotalBanner,
} from '../components/StateBlocks'
import { useAsyncResource } from '../hooks/useAsyncResource'
import { useUiStore } from '../store/uiStore'
import { useToastStore } from '../store/toastStore'
import { kiboColors } from '../theme/palette'
import { listVariants, itemVariants, bannerVariants } from '../animations/pageVariants'
import type { Ingreso, IngresoInput } from '../types/api'
import {
  createIngreso,
  deleteIngreso,
  listIngresos,
  updateIngreso,
} from '../services/ingresos'

export function IngresosPage() {
  const mes = useUiStore((s) => s.mesSeleccionado)
  const toast = useToastStore()
  const [filtroMedio, setFiltroMedio] = useState<'todos' | 'virtual' | 'efectivo'>('todos')
  
  const { data, loading, error, reload } = useAsyncResource(
    () => listIngresos(mes),
    [mes],
  )

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Ingreso | null>(null)
  const [deleting, setDeleting] = useState<Ingreso | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const rawItems = data ?? []
  
  // Filtrar localmente según selección
  const items = rawItems.filter((item) => {
    if (filtroMedio === 'todos') return true
    return item.medioPago === filtroMedio
  })

  // Totales basados en la lista completa del mes para no descalzar el banner
  const total = rawItems.reduce((acc, item) => acc + item.monto, 0)
  const totalAhorrado = rawItems
    .filter((item) => item.diezPorCientoGuardado)
    .reduce((acc, item) => acc + (item.monto * 0.1), 0)

  function openCreate() {
    setEditing(null)
    setModalOpen(true)
  }

  function openEdit(item: Ingreso) {
    setEditing(item)
    setModalOpen(true)
  }

  async function handleSubmit(payload: IngresoInput) {
    setSubmitting(true)
    try {
      if (editing) {
        await updateIngreso(editing.id, payload)
        toast.success('Ingreso actualizado')
      } else {
        await createIngreso(payload)
        toast.success('Ingreso registrado')
      }
      setModalOpen(false)
      setEditing(null)
      await reload()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No se pudo guardar el ingreso')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete() {
    if (!deleting) return
    setSubmitting(true)
    try {
      await deleteIngreso(deleting.id)
      setDeleting(null)
      toast.success('Ingreso eliminado')
      await reload()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No se pudo eliminar')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleToggleDiezPorCiento(item: Ingreso) {
    const nuevoEstado = !item.diezPorCientoGuardado
    try {
      // Si se activa, disparamos una lluvia de confetis zen (tonos verdes y dorados)
      if (nuevoEstado) {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#2D6A4F', '#52B788', '#D4A853', '#74C69D']
        })
      }
      
      await updateIngreso(item.id, {
        fecha: item.fecha,
        descripcion: item.descripcion,
        monto: item.monto,
        categoria: item.categoria,
        medioPago: item.medioPago,
        diezPorCientoGuardado: nuevoEstado,
      })
      toast.success(
        nuevoEstado ? '10% apartado como ahorro' : 'Ahorro del 10% desmarcado',
      )
      await reload()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No se pudo actualizar el ahorro')
    }
  }

  return (
    <Box>
      <PageHeader
        title="INGRESOS"
        accent={kiboColors.primary}
        icon={<TrendingUp />}
        actions={
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel id="filtro-medio-label">Medio de Pago</InputLabel>
            <Select
              labelId="filtro-medio-label"
              label="Medio de Pago"
              value={filtroMedio}
              onChange={(e) => setFiltroMedio(e.target.value as 'todos' | 'virtual' | 'efectivo')}
            >
              <MenuItem value="todos">Todos</MenuItem>
              <MenuItem value="virtual">Virtual / Banco</MenuItem>
              <MenuItem value="efectivo">Efectivo</MenuItem>
            </Select>
          </FormControl>
        }
      />

      {loading ? <LoadingBlock /> : null}
      {!loading && error ? <ErrorBlock message={error} /> : null}

      {!loading && !error ? (
        <>
          <motion.div
            variants={bannerVariants}
            initial="hidden"
            animate="visible"
          >
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
              <Box sx={{ flex: 1 }}>
                <TotalBanner label="Total de ingresos" accent={kiboColors.primary}>
                  <MontoDisplay valor={total} variantColor="ingreso" />
                </TotalBanner>
              </Box>
              <Box sx={{ flex: 1 }}>
                <TotalBanner label="10% Ahorrado acumulado" accent="#2E7D32">
                  <MontoDisplay valor={totalAhorrado} variantColor="ingreso" sx={{ color: '#2E7D32' }} />
                </TotalBanner>
              </Box>
            </Stack>
          </motion.div>

          {items.length === 0 ? (
            <EmptyBlock
              title="Sin ingresos para este filtro"
              description="Ajustá tu filtro de medio de pago o registrá un nuevo ingreso."
            />
          ) : (
            <motion.div
              variants={listVariants}
              initial="hidden"
              animate="visible"
            >
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div key={item.id} variants={itemVariants} layout>
                    <MovimientoItem
                      titulo={item.descripcion}
                      fecha={item.fecha}
                      categoria={item.categoria}
                      monto={item.monto}
                      variantColor="ingreso"
                      medioPago={item.medioPago}
                      diezPorCientoGuardado={item.diezPorCientoGuardado}
                      onToggleDiezPorCiento={() => void handleToggleDiezPorCiento(item)}
                      onEdit={() => openEdit(item)}
                      onDelete={() => setDeleting(item)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </>
      ) : null}

      <KiboFAB aria-label="Agregar ingreso" color="primary" onClick={openCreate} />

      <IngresoFormModal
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
        title="Eliminar ingreso"
        message={
          deleting
            ? `¿Eliminar "${deleting.descripcion}"? Esta acción no se puede deshacer.`
            : ''
        }
        loading={submitting}
        onClose={() => setDeleting(null)}
        onConfirm={() => void handleDelete()}
      />
    </Box>
  )
}
