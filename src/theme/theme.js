import { createTheme } from '@mui/material/styles';

export const getDesignTokens = (
  mode,
  language,
  primaryColor = '#6366f1',
  secondaryColor = '#f43f5e'
) => ({
  palette: {
    mode,
    primary: { main: primaryColor },
    secondary: { main: secondaryColor },
    background: {
      default: mode === 'dark' ? '#0f172a' : '#f8fafc',
      paper: mode === 'dark' ? '#1e293b' : '#ffffff',
    },
  },
  typography: {
    fontFamily:
      language === 'fa'
        ? 'Vazirmatn, Roboto, sans-serif'
        : 'Roboto, sans-serif',
  },
  direction: language === 'fa' ? 'rtl' : 'ltr',
  shape: { borderRadius: 12 },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          transition: 'all 0.2s',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 10,
          fontWeight: 500,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: mode === 'dark' ? '#1e293b' : '#ffffff',
          backgroundImage: 'none',
        },
      },
    },
  },
});

export const createAppTheme = (mode, language, customTheme) => {
  const primaryColor =
    typeof customTheme?.primary === 'string'
      ? customTheme.primary
      : '#6366f1';

  const secondaryColor =
    typeof customTheme?.secondary === 'string'
      ? customTheme.secondary
      : '#f43f5e';

  console.log('Creating theme with primary color:', primaryColor);

  return createTheme(
    getDesignTokens(mode, language, primaryColor, secondaryColor)
  );
};