import React from 'react';
import { Box, CircularProgress, Typography, useTheme, alpha } from '@mui/material';
import { useThemeContext } from '../../context/ThemeContext';
import { getTranslation } from '../../utils/translations';
import logo from '../../assets/images/logo.png';

const LoadingSpinner = () => {
  const theme = useTheme();
  const { language } = useThemeContext();

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: alpha(theme.palette.background.default, 0.95),
        zIndex: 9999,
      }}
    >
      <Box
        component="img"
        src={logo}
        alt="Logo"
        sx={{
          width: 100,
          height: 100,   
          mb: 2,
          animation: 'pulse 1.5s ease-in-out infinite',
          '@keyframes pulse': {
            '0%': { transform: 'scale(1)', opacity: 1 },
            '50%': { transform: 'scale(1.1)', opacity: 0.8 },
            '100%': { transform: 'scale(1)', opacity: 1 },
          },
          borderRadius: 2,
        }}
      />
      
      <CircularProgress size={60} thickness={4} />
      
      <Typography 
        variant="h6" 
        sx={{ 
          mt: 3,
          background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
        }}
      >
        GoalTracker
      </Typography>
      
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        {getTranslation(language, 'loading_goals')}
      </Typography>
    </Box>
  );
};

export default LoadingSpinner;