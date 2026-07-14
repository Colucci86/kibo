import { Box, Container } from '@mui/material'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BottomNav } from './BottomNav'
import { SideNav, SIDEBAR_COLLAPSED, SIDEBAR_WIDTH } from './SideNav'
import { TopBar } from './TopBar'
import { useUiStore } from '../../store/uiStore'
import { pageVariants } from '../../animations/pageVariants'

export function AppLayout() {
  const location = useLocation()
  const collapsed = useUiStore((s) => s.sidebarCollapsed)
  const sidebarWidth = collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_WIDTH

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* TopBar visible solo en mobile */}
      <TopBar />

      <Box sx={{ display: 'flex', flex: 1 }}>
        {/* Sidebar visible solo en desktop */}
        <SideNav />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: { md: `calc(100% - ${sidebarWidth}px)` },
            minHeight: '100vh',
            pb: {
              xs: 'calc(88px + env(safe-area-inset-bottom))',
              md: 4,
            },
            transition: 'width 0.2s ease',
          }}
        >
          <Container maxWidth="md" sx={{ py: { xs: 2.5, md: 4 }, px: { xs: 2, md: 3 } }}>
            {/* AnimatePresence envuelve el router para animar la salida de páginas */}
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </Container>
        </Box>
      </Box>

      {/* BottomNav visible solo en mobile */}
      <BottomNav />
    </Box>
  )
}
