import React, { useState } from 'react';
import {
  Box, Paper, Typography, Avatar, Button, TextField, Grid,
  Divider, IconButton, Chip, Snackbar, Alert, useTheme, 
  alpha, Card, CardContent, Container, Stack, LinearProgress
 } from '@mui/material';
import { Edit as EditIcon, Save as SaveIcon, Cancel as CancelIcon, 
  CalendarToday as CalendarIcon, EmojiEvents as TrophyIcon, 
  PhotoCamera as PhotoCameraIcon, Whatshot as FireIcon, CheckCircle as CheckIcon, 
  Flag as FlagIcon, Person as PersonIcon } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useGoalContext } from '../context/GoalContext';
import { useThemeContext } from '../context/ThemeContext';
import { calculateLevel } from '../utils/calculations';
import { getTranslation } from '../utils/translations';
import PageHeader from '../components/common/PageHeader';
import StatsCard from '../components/common/StatsCard';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const { goals, userStats } = useGoalContext();
  const { language } = useThemeContext();
  const theme = useTheme();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ name: user?.name || '', email: user?.email || '' });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  if (!user) {
    return (
      <Container maxWidth="lg">
        <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 4 }}>
          <Typography variant="h6">{getTranslation(language, 'please_login')}</Typography>
          <Button variant="contained" href="/login" sx={{ mt: 2 }}>{getTranslation(language, 'go_to_login')}</Button>
        </Paper>
      </Container>
    );
  }

  const level = calculateLevel(userStats?.xpTotal || 0);
  const completedGoals = goals?.filter(g => g.status === 'completed').length || 0;
  const activeGoals = goals?.filter(g => g.status === 'active').length || 0;
  const pausedGoals = goals?.filter(g => g.status === 'paused').length || 0;
  const memberSince = user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : getTranslation(language, 'recently');
  const xpProgress = ((userStats?.xpTotal || 0) % 100);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateUser({ profilePicture: reader.result });
        setSnackbar({ open: true, message: getTranslation(language, 'profile_picture_updated'), severity: 'success' });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    updateUser(editData);
    setIsEditing(false);
    setSnackbar({ open: true, message: getTranslation(language, 'profile_updated'), severity: 'success' });
  };

  return (
    <Container maxWidth="xl">
      <PageHeader title={getTranslation(language, 'my_profile')} subtitle={`${getTranslation(language, 'member_since')} ${memberSince}`} pageIcon={<PersonIcon/>} />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 4, background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)` }}>
            <Box sx={{ position: 'relative', display: 'inline-block' }}>
              <Avatar src={user.profilePicture} sx={{ width: 150, height: 150, mx: 'auto', mb: 2, border: `4px solid ${theme.palette.primary.main}`, boxShadow: 3 }}>{user.name?.charAt(0)?.toUpperCase()}</Avatar>
              <IconButton component="label" sx={{ position: 'absolute', bottom: 20, right: 0, backgroundColor: theme.palette.background.paper }}><PhotoCameraIcon /><input type="file" hidden accept="image/*" onChange={handleImageUpload} /></IconButton>
            </Box>

            {!isEditing ? (
              <>
                <Typography variant="h5" gutterBottom sx={{ mt: 2 }}>{user.name}</Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>{user.email}</Typography>
                <Chip icon={<CalendarIcon />} label={`${getTranslation(language, 'member_since')} ${memberSince}`} size="small" variant="outlined" sx={{ mt: 1 }} />
                <Button variant="outlined" startIcon={<EditIcon />} onClick={() => setIsEditing(true)} sx={{ mt: 3 }}>{getTranslation(language, 'edit_profile')}</Button>
              </>
            ) : (
              <Box sx={{ mt: 2 }}>
                <TextField fullWidth label={getTranslation(language, 'name')} value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} sx={{ mb: 2 }} />
                <TextField fullWidth label={getTranslation(language, 'email')} value={editData.email} onChange={(e) => setEditData({ ...editData, email: e.target.value })} sx={{ mb: 2 }} />
                <Stack direction="row" spacing={1}>
                  <Button fullWidth variant="contained" startIcon={<SaveIcon />} onClick={handleSave}>{getTranslation(language, 'save_changes')}</Button>
                  <Button fullWidth variant="outlined" startIcon={<CancelIcon />} onClick={() => setIsEditing(false)}>{getTranslation(language, 'cancel_changes')}</Button>
                </Stack>
              </Box>
            )}
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <StatsCard title={getTranslation(language, 'total_xp_label')} value={userStats?.xpTotal || 0} icon={<TrophyIcon />} color="warning" subtitle={`${getTranslation(language, 'level_prefix')} ${level}`} progress={xpProgress} />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <StatsCard title={getTranslation(language, 'day_streak_label_profile')} value={userStats?.streak || 0} icon={<FireIcon />} color="error" suffix={getTranslation(language, 'days_suffix')} />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <StatsCard title={getTranslation(language, 'goals_completed_label')} value={completedGoals} icon={<CheckIcon />} color="success" />
            </Grid>
          </Grid>

          <Card sx={{ borderRadius: 3, mt: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><FlagIcon color="primary" /> {getTranslation(language, 'goal_statistics')}</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid size={{ xs: 4 }} textAlign="center"><Typography variant="h5" fontWeight="bold">{goals?.length || 0}</Typography><Typography variant="caption">{getTranslation(language, 'total_goals_label')}</Typography></Grid>
                <Grid size={{ xs: 4 }} textAlign="center"><Typography variant="h5" fontWeight="bold" color="success.main">{activeGoals}</Typography><Typography variant="caption">{getTranslation(language, 'active_label')}</Typography></Grid>
                <Grid size={{ xs: 4 }} textAlign="center"><Typography variant="h5" fontWeight="bold" color="warning.main">{pausedGoals}</Typography><Typography variant="caption">{getTranslation(language, 'paused_label')}</Typography></Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Container>
  );
};

export default ProfilePage;