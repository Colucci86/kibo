import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  type DialogProps,
} from '@mui/material'
import { Close } from '@mui/icons-material'
import type { ReactNode } from 'react'

interface KiboModalProps extends Omit<DialogProps, 'title'> {
  title: string
  children: ReactNode
  actions?: ReactNode
  onClose: () => void
}

export function KiboModal({
  title,
  children,
  actions,
  open,
  onClose,
  maxWidth = 'sm',
  fullWidth = true,
  ...rest
}: KiboModalProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      PaperProps={{
        sx: { borderRadius: '16px' },
      }}
      {...rest}
    >
      <DialogTitle
        sx={{
          fontFamily: '"Noto Serif JP", Georgia, serif',
          pr: 6,
        }}
      >
        {title}
        <IconButton
          aria-label="Cerrar"
          onClick={onClose}
          sx={{ position: 'absolute', right: 12, top: 12 }}
        >
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers={false}>{children}</DialogContent>
      {actions ? <DialogActions sx={{ px: 3, pb: 2.5 }}>{actions}</DialogActions> : null}
    </Dialog>
  )
}
