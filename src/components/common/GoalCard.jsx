import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card, CardContent, Typography, Box, LinearProgress, Chip,
  IconButton, Button, Stack, useTheme, alpha, Tooltip, Divider, Avatar
} from '@mui/material';
import {
  Edit, Pause, PlayArrow, Delete, CheckCircle,
  TrendingUp, Flag, CalendarToday, AccessTime,
  EmojiEvents
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useGoalContext } from '../../context/GoalContext';
import { useThemeContext } from '../../context/ThemeContext';
import { calculateProgress, getDaysRemaining } from '../../utils/calculations';
import { getTranslation } from '../../utils/translations';
import ConfirmDialog from './ConfirmDialog';
import { CATEGORY } from '../../utils/categories';

const GoalCard = ({ goal, showActions = true }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const { language } = useThemeContext();
  const { addProgress, toggleGoalStatus, deleteGoal, completeGoal } = useGoalContext();
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (!goal) return null;

  const getProgressValue = () => {
    if (goal.status === 'completed') return 100;
    return calculateProgress(goal.progress || 0, goal.target || 1);
  };

  const progress = getProgressValue();
  const [icon, color] = (CATEGORY()[goal.category]) || ['🎯', '#6b7280'];

  const typeMap = {
    daily: [getTranslation(language, 'daily_habit'), <CalendarToday sx={{ fontSize: 14 }} />],
    count: [getTranslation(language, 'count_based'), <Flag sx={{ fontSize: 14 }} />],
    time: [getTranslation(language, 'time_based'), <AccessTime sx={{ fontSize: 14 }} />],
  };

  const [typeName, typeIcon] = typeMap[goal.type] || [getTranslation(language, 'goal'), <Flag sx={{ fontSize: 14 }} />];

  const formatProgress = () => {
    if (goal.status === 'completed') {
      const t = goal.target || 1;
      if (goal.type === 'time' && t >= 60) {
        return `${Math.floor(t/60)}h ${t%60}m / ${Math.floor(t/60)}h ${t%60}m`;
      }
      if (goal.type === 'daily') return `${t}/${t} ${getTranslation(language, 'days_short')}`;
      if (goal.type === 'count') return `${t}/${t} ${getTranslation(language, 'times_short')}`;
      if (goal.type === 'time') return `${t}/${t} ${getTranslation(language, 'min_short')}`;
      return `${t}/${t}`;
    }
    
    const p = goal.progress || 0, t = goal.target || 1;
    if (goal.type === 'time' && t >= 60) {
      return `${Math.floor(p/60)}h ${p%60}m / ${Math.floor(t/60)}h ${t%60}m`;
    }
    if (goal.type === 'daily') return `${p}/${t} ${getTranslation(language, 'days_short')}`;
    if (goal.type === 'count') return `${p}/${t} ${getTranslation(language, 'times_short')}`;
    if (goal.type === 'time') return `${p}/${t} ${getTranslation(language, 'min_short')}`;
    return `${p}/${t}`;
  };

  const statusMap = {
    active: [getTranslation(language, 'active'), TrendingUp, '#10b981'],
    paused: [getTranslation(language, 'paused'), Pause, '#f59e0b'],
    completed: [getTranslation(language, 'completed'), CheckCircle, '#3b82f6'],
  };

  const [statusText, StatusIcon] = statusMap[goal.status] || [goal.status, null, '#6b7280'];

  const isCompleted = goal.status === 'completed';
  const daysRemaining = getDaysRemaining(goal.endDate);
  const xp = goal.xpEarned || 0;

  const handleProgress = (e) => {
    e.stopPropagation();
    addProgress(goal.id);
  };

  return (
    <>
      <motion.div whileHover={{ y: -4 }} style={{ height: "100%" }}>
        <Card
          onClick={() => navigate(`/goals/${goal.id}`)}
          sx={{
            backgroundColor: alpha(color, 0.05),
            border: `1px solid ${alpha(color, 0.15)}`,
            borderRadius: 4,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            cursor: "pointer",
            "&:hover": {
              boxShadow: theme.shadows[12],
              borderColor: alpha(color, 0.4),
              transform: "translateY(-6px)",
            },
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", p: 2, pb: 0 }}>
            <Avatar sx={{ bgcolor: alpha(color, 0.15), color, width: 44, height: 44 }}>
              {icon}
            </Avatar>
            <Tooltip title={xp ? getTranslation(language, 'earned_xp') : getTranslation(language, 'potential_xp')}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.5, borderRadius: 20, bgcolor: alpha(xp ? theme.palette.success.main : theme.palette.warning.main, 0.15) }}>
                <EmojiEvents sx={{ fontSize: 16 }} />
                <Typography variant="caption" fontWeight="bold">+{xp || 20} XP</Typography>
              </Box>
            </Tooltip>
          </Box>

          <CardContent sx={{ flex: 1, p: 2 }}>
            <Typography variant="h6" sx={{ fontSize: "1.5rem", textDecoration: isCompleted && "line-through" }}>
              {goal.title || getTranslation(language, 'untitled_goal')}
            </Typography>

            <Stack direction="row" spacing={1} sx={{ my: 1 }}>
              <Chip label={goal.category} size="small" sx={{ bgcolor: alpha(color, 0.15), color }} />
              <Chip icon={typeIcon} label={typeName} size="small" />
              <Chip icon={StatusIcon && <StatusIcon sx={{ fontSize: 14 }} />} label={statusText} size="small" />
            </Stack>

            <Typography variant="caption">{progress}%</Typography>
            <LinearProgress 
              value={progress} 
              variant="determinate" 
              sx={{ bgcolor: alpha(color, 0.15), "& .MuiLinearProgress-bar": { bgcolor: color } }} 
            />

            <Box sx={{ mt: 1 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="caption">{formatProgress()}</Typography>
                {goal.endDate && (
                  <Typography variant="caption">
                    {daysRemaining < 0 ? getTranslation(language, 'overdue') : `${daysRemaining} ${getTranslation(language, 'days_short')}`}
                  </Typography>
                )}
              </Box>

              {(goal.startDate || goal.endDate) && (
                <Box sx={{ display: "flex", gap: 1, mt: 0.5, flexWrap: "wrap" }}>
                  {goal.startDate && <Typography variant="caption" color="text.secondary">{getTranslation(language, 'start_label')} {new Date(goal.startDate).toLocaleDateString()}</Typography>}
                  {goal.endDate && <Typography variant="caption" color="text.secondary">{getTranslation(language, 'end_label')} {new Date(goal.endDate).toLocaleDateString()}</Typography>}
                </Box>
              )}

              {goal.tags && goal.tags.length > 0 && (
                <Stack direction="row" spacing={0.5} mt={0.5} flexWrap="wrap">
                  {goal.tags.slice(0, 3).map((tag) => (
                    <Chip key={tag} label={tag} size="small" sx={{ height: 20, fontSize: "0.7rem", bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
                  ))}
                </Stack>
              )}
            </Box>

            {goal.streak > 0 && <Typography variant="caption">⭐ {goal.streak} {getTranslation(language, 'day_streak_label')}</Typography>}

            <Divider sx={{ my: 1 }} />

            {showActions && !isCompleted && (
              <Stack direction="row" spacing={1} mt={1} alignItems="center">
                <Tooltip title={getTranslation(language, 'mark_progress')}>
                  <Button 
                    size="small" 
                    onClick={handleProgress} 
                    sx={{ flexGrow: 1, textTransform: "none", borderRadius: 2, fontSize: "0.8rem", py: 0.6, backgroundColor: color, color: "#fff", "&:hover": { backgroundColor: alpha(color, 0.85) } }} 
                    startIcon={<CheckCircle sx={{ fontSize: 18, color: "#fff" }} />}
                  >
                    {getTranslation(language, 'mark_progress')}
                  </Button>
                </Tooltip>
                <Tooltip title={getTranslation(language, 'edit_goal_tooltip')}>
                  <IconButton 
                    size="small" 
                    onClick={(e) => { e.stopPropagation(); navigate(`/goals/${goal.id}/edit`); }} 
                    sx={{ bgcolor: alpha(theme.palette.info.main, 0.15), color: theme.palette.info.main, "&:hover": { bgcolor: alpha(theme.palette.info.main, 0.25) }, width: 32, height: 32 }}
                  >
                    <Edit sx={{ fontSize: 18 }} />
                  </IconButton>
                </Tooltip>
                <Tooltip title={goal.status === "active" ? getTranslation(language, 'pause_goal_tooltip') : getTranslation(language, 'resume_goal_tooltip')}>
                  <IconButton 
                    size="small" 
                    onClick={(e) => { e.stopPropagation(); toggleGoalStatus(goal.id); }} 
                    sx={{ bgcolor: alpha(goal.status === "active" ? theme.palette.warning.main : theme.palette.success.main, 0.15), color: goal.status === "active" ? theme.palette.warning.main : theme.palette.success.main, width: 32, height: 32 }}
                  >
                    {goal.status === "active" ? <Pause sx={{ fontSize: 18 }} /> : <PlayArrow sx={{ fontSize: 18 }} />}
                  </IconButton>
                </Tooltip>
                <Tooltip title={getTranslation(language, 'delete_goal_tooltip')}>
                  <IconButton 
                    size="small" 
                    onClick={(e) => { e.stopPropagation(); setConfirmOpen(true); }} 
                    sx={{ bgcolor: alpha(theme.palette.error.main, 0.15), color: theme.palette.error.main, width: 32, height: 32 }}
                  >
                    <Delete sx={{ fontSize: 18 }} />
                  </IconButton>
                </Tooltip>
              </Stack>
            )}

            {isCompleted && <Chip label={getTranslation(language, 'completed_label')} color="success" size="small" />}
          </CardContent>
        </Card>
      </motion.div>

      <ConfirmDialog 
        open={confirmOpen} 
        onClose={() => setConfirmOpen(false)} 
        onConfirm={() => deleteGoal(goal.id)} 
        title={getTranslation(language, 'delete_goal_title')} 
        message={getTranslation(language, 'confirm_delete_message')} 
      />
    </>
  );
};

export default GoalCard;