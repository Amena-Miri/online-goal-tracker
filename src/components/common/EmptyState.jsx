import React from 'react';
import { Box, Typography, Button, Paper, useTheme, alpha } from '@mui/material';
import { Add as AddIcon, Flag as FlagIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useThemeContext } from '../../context/ThemeContext';
import { getTranslation } from '../../utils/translations';

const EmptyState = ({ 
  title, 
  message, 
  showButton = false, 
  buttonText, 
  buttonLink = '/goals/new', 
  icon: Icon = FlagIcon 
}) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { language } = useThemeContext();
  
  const finalButtonText = buttonText || getTranslation(language, 'create_new_goal_button');

  return (
    <Paper
      sx={{
        p: 6,
        textAlign: 'center',
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.03)} 0%, ${alpha(theme.palette.secondary.main, 0.03)} 100%)`,
        borderRadius: 4,
      }}
    >
      <Icon sx={{ fontSize: 80, color: alpha(theme.palette.primary.main, 0.3), mb: 2 }} />
      <Typography variant="h6" color="text.secondary" gutterBottom>
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {message}
      </Typography>
      {showButton && (
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate(buttonLink)}
          size="large"
        >
          {finalButtonText}
        </Button>
      )}
    </Paper>
  );
};

export default EmptyState;