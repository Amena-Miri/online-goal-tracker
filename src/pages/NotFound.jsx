import React from 'react';
import { Box, Typography, Button, Paper, useTheme, alpha } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Home as HomeIcon, SentimentDissatisfied as SadIcon } from '@mui/icons-material';
import { useThemeContext } from '../context/ThemeContext';
import { getTranslation } from '../utils/translations';

const NotFound = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { language } = useThemeContext();

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '70vh',
      }}
    >
      <Paper
        sx={{
          p: 6,
          textAlign: 'center',
          borderRadius: 4,
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
        }}
      >
        <SadIcon sx={{ fontSize: 80, color: alpha(theme.palette.primary.main, 0.3), mb: 2 }} />
        <Typography variant="h1" sx={{ fontSize: '6rem', fontWeight: 'bold', color: 'primary.main' }}>
          404
        </Typography>
        <Typography variant="h5" gutterBottom>
          {getTranslation(language, 'page_not_found')}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          {getTranslation(language, 'page_not_found_message')}
        </Typography>
        <Button
          variant="contained"
          startIcon={<HomeIcon />}
          onClick={() => navigate('/dashboard')}
          size="large"
        >
          {getTranslation(language, 'go_back_home')}
        </Button>
      </Paper>
    </Box>
  );
};

export default NotFound;