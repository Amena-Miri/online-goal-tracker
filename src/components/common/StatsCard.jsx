import React from 'react';
import { Paper, Typography, Box, useTheme, alpha, LinearProgress } from '@mui/material';
import { motion } from 'framer-motion';

const StatsCard = ({ 
  title, 
  value, 
  icon, 
  color = 'primary', 
  suffix = '', 
  subtitle = '', 
  progress = null,
  onClick = null 
}) => {
  const theme = useTheme();
  const colorMap = {
    primary: { main: theme.palette.primary.main, light: alpha(theme.palette.primary.main, 0.1) },
    warning: { main: theme.palette.warning.main, light: alpha(theme.palette.warning.main, 0.1) },
    error: { main: theme.palette.error.main, light: alpha(theme.palette.error.main, 0.1) },
    success: { main: theme.palette.success.main, light: alpha(theme.palette.success.main, 0.1) },
    info: { main: theme.palette.info.main, light: alpha(theme.palette.info.main, 0.1) },
    secondary: { main: theme.palette.secondary.main, light: alpha(theme.palette.secondary.main, 0.1) },
  };

  const currentColor = colorMap[color] || colorMap.primary;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      style={{ height: '100%', cursor: onClick ? 'pointer' : 'default' }}
      onClick={onClick}
    >
      <Paper
        sx={{
          p: 2.5,
          textAlign: 'center',
          background: `linear-gradient(135deg, ${currentColor.light} 0%, ${alpha(currentColor.main, 0.02)} 100%)`,
          borderRadius: 4,
          transition: 'all 0.3s',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          border: `1px solid ${alpha(currentColor.main, 0.1)}`,
          '&:hover': {
            boxShadow: theme.shadows[4],
          },
        }}
      >
        {/* Icon */}
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: 3,
            backgroundColor: alpha(currentColor.main, 0.15),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 1.5,
            color: currentColor.main,
          }}
        >
          {React.cloneElement(icon, { sx: { fontSize: 32 } })}
        </Box>

        {/* Value */}
        <Typography
          variant="h3"
          fontWeight="bold"
          sx={{
            fontSize: { xs: '1.75rem', sm: '2rem', md: '2.25rem' },
            color: currentColor.main,
            lineHeight: 1.2,
            mb: 0.5,
          }}
        >
          {value} {suffix}
        </Typography>

        {/* Title */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ fontWeight: 500, mb: subtitle ? 0.5 : 0 }}
        >
          {title}
        </Typography>

        {/* Subtitle */}
        {subtitle && (
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        )}

        {/* Progress Bar */}
        {progress !== null && (
          <Box sx={{ mt: 1.5 }}>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{
                height: 4,
                borderRadius: 2,
                backgroundColor: alpha(currentColor.main, 0.2),
                '& .MuiLinearProgress-bar': {
                  backgroundColor: currentColor.main,
                  borderRadius: 2,
                },
              }}
            />
          </Box>
        )}
      </Paper>
    </motion.div>
  );
};

export default StatsCard;