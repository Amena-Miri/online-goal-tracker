import React, { useState, useEffect, useRef } from 'react';
import {
  Box, Paper, Typography, Button, Stack, FormControl, InputLabel,
  Select, MenuItem, Alert, Grid, LinearProgress, useTheme, alpha,
  Avatar, Card, CardContent,
} from '@mui/material';
import { PlayArrow as PlayIcon, Pause as PauseIcon, Refresh as RefreshIcon, Timer as TimerIcon } from '@mui/icons-material';
import { useGoalContext } from '../context/GoalContext';
import { useAuth } from '../context/AuthContext';
import { useThemeContext } from '../context/ThemeContext';
import { getTranslation } from '../utils/translations';
import PageHeader from '../components/common/PageHeader';

const FocusTimer = () => {
  const theme = useTheme();
  const { language } = useThemeContext();
  const { goals, updateUserStats, userStats } = useGoalContext();
  const { user } = useAuth();
  
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('focus');
  const [selectedGoal, setSelectedGoal] = useState('');
  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem(`focus_sessions_${user?.id}`);
    return saved ? parseInt(saved) : 0;
  });
  const intervalRef = useRef(null);

  const presets = { focus: 25 * 60, shortBreak: 5 * 60, longBreak: 15 * 60 };

  useEffect(() => {
    localStorage.setItem(`focus_sessions_${user?.id}`, sessions.toString());
  }, [sessions, user?.id]);

  const getModeColor = () => {
    if (mode === 'focus') return theme.palette.primary.main;
    if (mode === 'shortBreak') return theme.palette.success.main;
    return theme.palette.info.main;
  };

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            clearInterval(intervalRef.current);
            setIsActive(false);
            
            if (mode === 'focus') {
              const newSessions = sessions + 1;
              setSessions(newSessions);
              updateUserStats({ xpTotal: (userStats?.xpTotal || 0) + 20 });
              
              if (newSessions % 4 === 0) {
                setMode('longBreak');
                setTimeLeft(presets.longBreak);
              } else {
                setMode('shortBreak');
                setTimeLeft(presets.shortBreak);
              }
            } else {
              setMode('focus');
              setTimeLeft(presets.focus);
            }
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isActive, mode, sessions]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleModeChange = (newMode) => {
    if (isActive) setIsActive(false);
    setMode(newMode);
    setTimeLeft(presets[newMode]);
  };

  const progressPercent = ((presets[mode] - timeLeft) / presets[mode]) * 100;
  const totalFocusHours = Math.floor(sessions * 25 / 60);
  const totalFocusMinutes = sessions * 25 % 60;

  return (
    <Box>
      <PageHeader title={getTranslation(language, 'focus_timer_title')} subtitle={`${sessions} ${getTranslation(language, 'sessions_completed')}`} pageIcon={<TimerIcon/>} />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 4, background: `linear-gradient(135deg, ${alpha(getModeColor(), 0.1)} 0%, ${alpha(getModeColor(), 0.05)} 100%)` }}>
            <Typography variant="h5" gutterBottom>
              {mode === 'focus' ? getTranslation(language, 'focus_time') : mode === 'shortBreak' ? getTranslation(language, 'short_break') : getTranslation(language, 'long_break')}
            </Typography>
            
            <Box sx={{ my: 4 }}>
              <Typography variant="h1" sx={{ fontSize: { xs: '4rem', md: '6rem' }, fontWeight: 'bold', fontFamily: 'monospace', color: getModeColor() }}>
                {formatTime(timeLeft)}
              </Typography>
              <LinearProgress variant="determinate" value={progressPercent} sx={{ mt: 2, height: 8, borderRadius: 4, bgcolor: alpha(getModeColor(), 0.2), '& .MuiLinearProgress-bar': { bgcolor: getModeColor() } }} />
            </Box>

            <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 4 }}>
              <Button variant="contained" size="large" startIcon={!isActive ? <PlayIcon /> : <PauseIcon />} onClick={() => setIsActive(!isActive)} sx={{ minWidth: 120 }}>
                {!isActive ? getTranslation(language, 'start_timer') : getTranslation(language, 'pause_timer')}
              </Button>
              <Button variant="outlined" size="large" startIcon={<RefreshIcon />} onClick={() => { setIsActive(false); setTimeLeft(presets[mode]); }}>
                {getTranslation(language, 'reset_timer')}
              </Button>
            </Stack>

            <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap">
              <Button variant={mode === 'focus' ? 'contained' : 'outlined'} onClick={() => handleModeChange('focus')} size="small">
                {getTranslation(language, 'focus_mode')}
              </Button>
              <Button variant={mode === 'shortBreak' ? 'contained' : 'outlined'} onClick={() => handleModeChange('shortBreak')} size="small">
                {getTranslation(language, 'short_break_mode')}
              </Button>
              <Button variant={mode === 'longBreak' ? 'contained' : 'outlined'} onClick={() => handleModeChange('longBreak')} size="small">
                {getTranslation(language, 'long_break_mode')}
              </Button>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Paper sx={{ p: 3, mb: 3, borderRadius: 4 }}>
            <Typography variant="h6" gutterBottom>{getTranslation(language, 'select_goal')}</Typography>
            <FormControl fullWidth>
              <InputLabel>{getTranslation(language, 'choose_goal_label')}</InputLabel>
              <Select value={selectedGoal} onChange={(e) => setSelectedGoal(e.target.value)}>
                <MenuItem value="">{getTranslation(language, 'none')}</MenuItem>
                {goals?.filter(g => g.status === 'active').map(goal => <MenuItem key={goal.id} value={goal.title}>{goal.title}</MenuItem>)}
              </Select>
            </FormControl>
            {selectedGoal && <Alert severity="info" sx={{ mt: 2 }}>{getTranslation(language, 'focusing_on')} <strong>{selectedGoal}</strong></Alert>}
          </Paper>

          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>{getTranslation(language, 'todays_stats')}</Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 4 }} textAlign="center">
                  <Avatar sx={{ mx: 'auto', mb: 1, bgcolor: alpha(theme.palette.primary.main, 0.1) }}>
                    <TimerIcon fontSize="small" />
                  </Avatar>
                  <Typography variant="h5" fontWeight="bold">{sessions}</Typography>
                  <Typography variant="caption">{getTranslation(language, 'sessions_label')}</Typography>
                </Grid>
                <Grid size={{ xs: 4 }} textAlign="center">
                  <Avatar sx={{ mx: 'auto', mb: 1, bgcolor: alpha(theme.palette.success.main, 0.1) }}>
                    <TimerIcon fontSize="small" />
                  </Avatar>
                  <Typography variant="h5" fontWeight="bold">{totalFocusHours > 0 ? `${totalFocusHours}h` : `${totalFocusMinutes}m`}</Typography>
                  <Typography variant="caption">{getTranslation(language, 'focus_time_label')}</Typography>
                </Grid>
                <Grid size={{ xs: 4 }} textAlign="center">
                  <Avatar sx={{ mx: 'auto', mb: 1, bgcolor: alpha(theme.palette.warning.main, 0.1) }}>
                    <TimerIcon fontSize="small" />
                  </Avatar>
                  <Typography variant="h5" fontWeight="bold" color="warning.main">+{sessions * 20}</Typography>
                  <Typography variant="caption">{getTranslation(language, 'xp_earned_label_timer')}</Typography>
                </Grid>
              </Grid>
              <Alert severity="success" sx={{ mt: 2 }}>{getTranslation(language, 'focus_tip')}</Alert>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FocusTimer;