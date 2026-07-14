import { createTheme, type Theme } from '@mui/material/styles'
import { kiboColors } from './palette'
import { kiboTypography } from './typography'

function buildTheme(mode: 'light' | 'dark'): Theme {
  const isLight = mode === 'light'

  return createTheme({
    palette: {
      mode,
      primary: {
        main: kiboColors.primary,
        light: kiboColors.secondary,
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: kiboColors.secondary,
        contrastText: kiboColors.textLight,
      },
      error: {
        main: kiboColors.error,
      },
      warning: {
        main: kiboColors.accent,
      },
      background: {
        default: isLight ? kiboColors.backgroundLight : kiboColors.backgroundDark,
        paper: isLight ? kiboColors.surfaceLight : kiboColors.surfaceDark,
      },
      text: {
        primary: isLight ? kiboColors.textLight : kiboColors.textDark,
        secondary: isLight ? '#5A5A5A' : '#B0B0C0',
      },
    },
    typography: kiboTypography,
    shape: {
      borderRadius: 16,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: isLight
              ? kiboColors.backgroundLight
              : kiboColors.backgroundDark,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            ...(isLight
              ? {
                  backgroundColor: 'rgba(255, 255, 255, 0.88)',
                  backdropFilter: 'blur(6px)',
                }
              : {}),
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
            },
          },
        },
      },
      MuiFab: {
        styleOverrides: {
          root: {
            boxShadow: '0 4px 16px rgba(45, 106, 79, 0.25)',
          },
        },
      },
    },
  })
}

export const lightTheme = buildTheme('light')
export const darkTheme = buildTheme('dark')

export function getKiboTheme(mode: 'light' | 'dark'): Theme {
  return mode === 'dark' ? darkTheme : lightTheme
}
