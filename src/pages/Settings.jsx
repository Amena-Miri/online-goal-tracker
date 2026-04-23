import React, { useState } from 'react';
import {
  Box,  Paper,  Typography,  FormControl,  Divider,
  FormControlLabel,  Switch,  RadioGroup, Radio,
  Button,  Alert,  Grid,  Stack, useTheme,  alpha,
  Container,  Card,  CardContent,  IconButton,  Tooltip,
} from '@mui/material';
import {
  ColorLens as ColorIcon,
  Delete as DeleteIcon,
  Brightness4 as DarkIcon,
  Brightness7 as LightIcon,
  Language as LanguageIcon,
  Notifications as NotificationsIcon,
  Storage as StorageIcon,
  Person as PersonIcon,
  Check as CheckIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import { useThemeContext } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useGoalContext } from '../context/GoalContext';
import { clearAllData } from '../utils/localStorage';
import { getTranslation } from '../utils/translations';
import PageHeader from '../components/common/PageHeader';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { useSnackbar } from 'notistack';

const Settings = () => {
  const { themeMode, language, toggleTheme, changeLanguage, customTheme, updateCustomTheme } = useThemeContext();
  const { user, updateUser } = useAuth();
  const { goals, userStats } = useGoalContext();
  const theme = useTheme();
  const { enqueueSnackbar } = useSnackbar();
  
  const [notifications, setNotifications] = useState(user?.settings?.notifications ?? true);
  const [clearDataDialog, setClearDataDialog] = useState(false);
  const [selectedColor, setSelectedColor] = useState(customTheme?.primary || '#6366f1');

  const handleNotificationToggle = () => {
    const newValue = !notifications;
    setNotifications(newValue);
    updateUser({
      settings: { ...user?.settings, notifications: newValue },
    });
    enqueueSnackbar(newValue ? getTranslation(language, 'notifications_enabled_msg') : getTranslation(language, 'notifications_disabled_msg'), { variant: 'info' });
  };

  const handleClearData = () => {
    clearAllData();
    enqueueSnackbar(getTranslation(language, 'data_cleared_msg'), { variant: 'success' });
    setClearDataDialog(false);
    setTimeout(() => window.location.reload(), 1000);
  };

  const colorPresets = [
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Pink', value: '#ff47a6' },
    { name: 'Green', value: '#10b981' },
    { name: 'Yellow', value: '#f1f50b' },
    { name: 'Red', value: '#f03434' },
    { name: 'Purple', value: '#c600ed' },
    { name: 'Cyan', value: '#06b6d4' },
    { name: 'Lime', value: '#3add5e' },
    { name: 'Violet', value: '#9735ff' },
    { name: 'Amber', value: '#f97316' },
  ];

  const handleColorChange = (colorValue) => {
    setSelectedColor(colorValue);
    const newTheme = { ...customTheme, primary: colorValue };
    updateCustomTheme(newTheme);
    enqueueSnackbar(getTranslation(language, 'theme_color_updated_msg'), { variant: 'success' });
  };

  const activeGoals = goals?.filter(g => g.status === 'active').length || 0;
  const completedGoals = goals?.filter(g => g.status === 'completed').length || 0;

  return (
    <Container maxWidth="xl">
      <PageHeader
        title={getTranslation(language, 'settings_title')}
        subtitle={getTranslation(language, 'settings_subtitle')}
        pageIcon={<SettingsIcon/>} 
      />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ borderRadius: 4, height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LanguageIcon color="primary" />
                {getTranslation(language, 'language_label')}
              </Typography>
              <RadioGroup
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                sx={{ mb: 3 }}
              >
                <FormControlLabel value="en" control={<Radio />} label={getTranslation(language, 'English')} />
                <FormControlLabel value="fa" control={<Radio />} label={getTranslation(language, 'فارسی')} />
              </RadioGroup>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {themeMode === 'dark' ? <DarkIcon /> : <LightIcon />}
                {getTranslation(language, 'theme_label')}
              </Typography>
              <RadioGroup value={themeMode} onChange={toggleTheme} sx={{ mb: 3 }}>
                <FormControlLabel value="light" control={<Radio />} label={getTranslation(language, 'light_theme')} />
                <FormControlLabel value="dark" control={<Radio />} label={getTranslation(language, 'dark_theme')} />
              </RadioGroup>

              <Divider sx={{ my: 3 }} />

              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <ColorIcon color="primary" />
                {getTranslation(language, 'theme_color_label')}
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: 'block' }}>
                {getTranslation(language, 'select_primary_color')}
              </Typography>
              <Grid container spacing={1}>
                {colorPresets.map((color) => (
                  <Grid size={{ xs: 3, sm: 2 }} key={color.value}>
                    <Tooltip title={color.name}>
                      <IconButton
                        onClick={() => handleColorChange(color.value)}
                        sx={{
                          bgcolor: color.value,
                          width: { xs: 40, sm: 45 },
                          height: { xs: 40, sm: 45 },
                          border: selectedColor === color.value ? `3px solid ${theme.palette.background.paper}` : 'none',
                          boxShadow: selectedColor === color.value ? `0 0 0 2px ${color.value}` : 'none',
                          '&:hover': { transform: 'scale(1.1)' },
                          transition: 'all 0.2s',
                        }}
                      >
                        {selectedColor === color.value && (
                          <CheckIcon sx={{ color: 'white', fontSize: 20 }} />
                        )}
                      </IconButton>
                    </Tooltip>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Notifications */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ borderRadius: 4, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <NotificationsIcon color="primary" />
                {getTranslation(language, 'notifications_label')}
              </Typography>
              <FormControlLabel
                control={<Switch checked={notifications} onChange={handleNotificationToggle} />}
                label={getTranslation(language, 'enable_notifications_label')}
              />
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <StorageIcon color="primary" />
                {getTranslation(language, 'data_management_label')}
              </Typography>
              <Alert severity="warning" sx={{ mb: 2 }}>
                {getTranslation(language, 'clear_data_warning')}
              </Alert>
              <Button
                variant="contained"
                color="error"
                startIcon={<DeleteIcon />}
                onClick={() => setClearDataDialog(true)}
              >
                {getTranslation(language, 'clear_all_data_button')}
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Account Statistics */}
        <Grid size={{ xs: 12 }}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PersonIcon color="primary" />
                {getTranslation(language, 'account_statistics_label')}
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 6, sm: 3 }} textAlign="center">
                  <Typography variant="h4" fontWeight="bold">{goals?.length || 0}</Typography>
                  <Typography variant="caption">{getTranslation(language, 'total_goals_label')}</Typography>
                </Grid>
                <Grid size={{ xs: 6, sm: 3 }} textAlign="center">
                  <Typography variant="h4" fontWeight="bold">{activeGoals}</Typography>
                  <Typography variant="caption">{getTranslation(language, 'active_label')}</Typography>
                </Grid>
                <Grid size={{ xs: 6, sm: 3 }} textAlign="center">
                  <Typography variant="h4" fontWeight="bold">{completedGoals}</Typography>
                  <Typography variant="caption">{getTranslation(language, 'completed_label')}</Typography>
                </Grid>
                <Grid size={{ xs: 6, sm: 3 }} textAlign="center">
                  <Typography variant="h4" fontWeight="bold">{userStats?.xpTotal || 0}</Typography>
                  <Typography variant="caption">{getTranslation(language, 'total_xp_label')}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <ConfirmDialog
        open={clearDataDialog}
        onClose={() => setClearDataDialog(false)}
        onConfirm={handleClearData}
        title={getTranslation(language, 'clear_data_confirm_title')}
        message={getTranslation(language, 'clear_data_confirm_message')}
        confirmText={getTranslation(language, 'clear_data_confirm_button')}
      />
    </Container>
  );
};

export default Settings;