import React from 'react';
import { Box, Typography, Button, Paper, Avatar, Stack, useTheme, alpha } from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useThemeContext } from '../../context/ThemeContext';
import { getTranslation } from '../../utils/translations';

const PageHeader = ({
  title,
  subtitle,
  actionText,
  actionIcon,
  onAction,
  showBack = false,
  backLink,
  pageIcon,
}) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { language } = useThemeContext();
  const goBack = () => navigate(backLink || -1);

  return (
    <Box sx={{ mb: 4 }}>
      {/* Back Button */}
      {showBack && (
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={goBack}
          sx={{ mb: 2, color: 'text.secondary', textTransform: 'none' }}
        >
          {getTranslation(language, 'back_button_text')}
        </Button>
      )}

      {/* Header Box */}
      <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }}>
        <Paper
          sx={{
            p: { xs: 2, md: 3 },
            borderRadius: 4,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            background: `linear-gradient(135deg,
              ${alpha(theme.palette.primary.main, 0.1)},
              ${alpha(theme.palette.secondary.main, 0.05)})`,
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            {pageIcon && (
              <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48, boxShadow: 2 }}>
                {pageIcon}
              </Avatar>
            )}
            <Box>
              <Typography variant="h5" fontWeight="bold">{title}</Typography>
              {subtitle && (
                <Typography variant="body2" color="text.secondary" mt={0.5}>
                  {subtitle}
                </Typography>
              )}
            </Box>
          </Stack>

          {actionText && onAction && (
            <Button
              variant="contained"
              startIcon={actionIcon}
              onClick={onAction}
              sx={{ borderRadius: 3, px: 3, textTransform: 'none' }}
            >
              {actionText}
            </Button>
          )}
        </Paper>
      </motion.div>
    </Box>
  );
};

export default PageHeader;