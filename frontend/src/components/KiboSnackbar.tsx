import { Alert, Snackbar } from '@mui/material'
import { useToastStore } from '../store/toastStore'

export function KiboSnackbar() {
  const open = useToastStore((s) => s.open)
  const message = useToastStore((s) => s.message)
  const severity = useToastStore((s) => s.severity)
  const close = useToastStore((s) => s.close)

  return (
    <Snackbar
      open={open}
      autoHideDuration={3200}
      onClose={(_e, reason) => {
        if (reason === 'clickaway') return
        close()
      }}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      sx={{
        bottom: {
          xs: 'calc(96px + env(safe-area-inset-bottom))',
          md: 24,
        },
      }}
    >
      <Alert
        onClose={close}
        severity={severity}
        variant="filled"
        sx={{ width: '100%', borderRadius: '12px' }}
      >
        {message}
      </Alert>
    </Snackbar>
  )
}
