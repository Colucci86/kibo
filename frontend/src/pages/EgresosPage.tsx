import { useState } from 'react'
import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material'
import { TrendingDown, FlashOn } from '@mui/icons-material'
import { motion, AnimatePresence } from 'framer-motion'
import { PageHeader } from '../components/PageHeader'
import { KiboFAB } from '../components/KiboFAB'
import { MontoDisplay } from '../components/MontoDisplay'
import { MovimientoItem } from '../components/MovimientoItem'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { EgresoFormModal } from '../components/forms/EgresoFormModal'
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
import type { Egreso, EgresoInput } from '../types/api'
import {
  CATEGORIAS_EGRESO,
  type CategoriaEgreso,
} from '../types/categorias'
import {
  createEgreso,
  deleteEgreso,
  listEgresos,
  updateEgreso,
} from '../services/egresos'

export function EgresosPage() {
  const mes = useUiStore((s) => s.mesSeleccionado)
  const toast = useToastStore()
  const [categoria, setCategoria] = useState<CategoriaEgreso | ''>('')

  const { data, loading, error, reload } = useAsyncResource(
    () => listEgresos(mes, categoria),
    [mes, categoria],
  )

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Egreso | null>(null)
  const [deleting, setDeleting] = useState<Egreso | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const items = data ?? []
  const total = items.reduce((acc, item) => acc + item.monto, 0)

  function openCreate() {
    setEditing(null)
    setModalOpen(true)
  }

  function openEdit(item: Egreso) {
    setEditing(item)
    setModalOpen(true)
  }

  async function handleSubmit(payload: EgresoInput) {
    setSubmitting(true)
    try {
      if (editing) {
        await updateEgreso(editing.id, payload)
        toast.success('Egreso actualizado')
      } else {
        await createEgreso(payload)
        toast.success('Egreso registrado')
      }
      setModalOpen(false)
      setEditing(null)
      await reload()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No se pudo guardar el egreso')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete() {
    if (!deleting) return
    setSubmitting(true)
    try {
      await deleteEgreso(deleting.id)
      setDeleting(null)
      toast.success('Egreso eliminado')
      await reload()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No se pudo eliminar')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Box>
      <PageHeader
        title="EGRESOS"
        accent={kiboColors.error}
        icon={<TrendingDown />}
        actions={
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel id="filtro-cat">Categoría</InputLabel>
            <Select
              labelId="filtro-cat"
              label="Categoría"
              value={categoria}
              onChange={(e) =>
                setCategoria(e.target.value as CategoriaEgreso | '')
              }
            >
              <MenuItem value="">Todas</MenuItem>
              {CATEGORIAS_EGRESO.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        }
      />

      {loading ? <LoadingBlock /> : null}
      {!loading && error ? <ErrorBlock message={error} /> : null}

      {!loading && !error ? (
        <>
          <motion.div variants={bannerVariants} initial="hidden" animate="visible">
            <TotalBanner label="Total del mes" accent={kiboColors.error}>
              <MontoDisplay valor={total} variantColor="egreso" />
            </TotalBanner>
          </motion.div>

          {items.length === 0 ? (
            <EmptyBlock
              title="Sin egresos este mes"
              description="Registrá salidas y compras impulsivas — sin juicios, solo claridad."
            />
          ) : (
            <motion.div variants={listVariants} initial="hidden" animate="visible">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div key={item.id} variants={itemVariants} layout>
                    <MovimientoItem
                      titulo={item.descripcion}
                      fecha={item.fecha}
                      categoria={item.categoria}
                      monto={item.monto}
                      variantColor="egreso"
                      meta={
                        item.esImpulsivo ? (
                          <Chip
                            size="small"
                            icon={<FlashOn />}
                            label="Impulsivo"
                            color="warning"
                            variant="outlined"
                          />
                        ) : null
                      }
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

      <KiboFAB
        aria-label="Agregar egreso"
        onClick={openCreate}
        sx={{ bgcolor: kiboColors.error, '&:hover': { bgcolor: '#A93226' } }}
      />

      <EgresoFormModal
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
        title="Eliminar egreso"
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
