import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box, Paper, Typography, Button, Grid, Chip, LinearProgress,
  Divider, IconButton, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, Stack, useTheme, alpha, Avatar, Card, CardContent,
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  CalendarToday as CalendarIcon,
  Flag as FlagIcon,
  EmojiEvents as TrophyIcon,
  TrendingUp as TrendingUpIcon,
  Schedule as ScheduleIcon,
  CheckCircle as CheckCircleIcon,
} from "@mui/icons-material";
import { useGoalContext } from "../context/GoalContext";
import { getDaysRemaining, formatDate } from "../utils/calculations";
import ConfirmDialog from "../components/common/ConfirmDialog";
import PageHeader from "../components/common/PageHeader";
import { useSnackbar } from "notistack";
import { useThemeContext } from "../context/ThemeContext";
import { getTranslation } from "../utils/translations";
import { getAllCategories } from "../utils/categories";

const GoalDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const { language } = useThemeContext();
  const { goals, addProgress, toggleGoalStatus, deleteGoal, completeGoal } = useGoalContext();
  const { enqueueSnackbar } = useSnackbar();

  const [progressDialogOpen, setProgressDialogOpen] = useState(false);
  const [progressAmount, setProgressAmount] = useState(1);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const goal = goals.find((g) => g.id === id);

  if (!goal) {
    return (
      <Box sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h5">{getTranslation(language, "goal_not_found_text")}</Typography>
        <Button variant="contained" onClick={() => navigate("/goals")} sx={{ mt: 2 }}>
          {getTranslation(language, "back_to_goals_button")}
        </Button>
      </Box>
    );
  }

  const categories = getAllCategories();
  const category = categories.find(c => c.name === goal.category);
  const categoryColor = category?.color || "#6b7280";
  const categoryIcon = category?.icon || "🎯";

  const progress = Math.min(100, Math.round(((goal.progress || 0) / (goal.target || 1)) * 100));
  const daysRemaining = getDaysRemaining(goal.endDate);
  const isActive = goal.status === "active";
  const isCompleted = goal.status === "completed";

  const getTypeLabel = () => {
    const p = goal.progress || 0, t = goal.target || 1;
    if (goal.type === "daily") return `${p}/${t} ${getTranslation(language, "days_text")}`;
    if (goal.type === "count") return `${p}/${t} ${getTranslation(language, "times_text")}`;
    if (goal.type === "time") {
      if (t >= 60) return `${Math.floor(p / 60)}h ${p % 60}m / ${Math.floor(t / 60)}h ${t % 60}m`;
      return `${p}/${t} ${getTranslation(language, "minutes_text")}`;
    }
    return `${p}/${t}`;
  };

  const getTypeIcon = () => {
    if (goal.type === "daily") return <CalendarIcon />;
    if (goal.type === "time") return <ScheduleIcon />;
    return <FlagIcon />;
  };

  const getTypeName = () => {
    if (goal.type === "daily") return getTranslation(language, "daily_habit");
    if (goal.type === "time") return getTranslation(language, "time_based");
    return getTranslation(language, "count_based");
  };

  const handleAddProgress = () => {
    addProgress(goal.id, progressAmount);
    const newProgress = (goal.progress || 0) + progressAmount;
    if (newProgress >= (goal.target || 1)) {
      completeGoal(goal.id);
      enqueueSnackbar(getTranslation(language, "goal_completed_msg"), { variant: "success" });
    } else {
      enqueueSnackbar(getTranslation(language, "progress_added"), { variant: "success" });
    }
    setProgressDialogOpen(false);
    setProgressAmount(1);
  };

  const handleDelete = () => {
    deleteGoal(goal.id);
    enqueueSnackbar(getTranslation(language, "goal_deleted"), { variant: "success" });
    navigate("/goals");
  };

  return (
    <Box>
      <PageHeader title={goal.title} showBack backLink="/goals" />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 4, borderRadius: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 3, flexWrap: "wrap", gap: 2 }}>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Chip label={goal.category} sx={{ bgcolor: categoryColor, color: "white" }} />
                <Chip icon={getTypeIcon()} label={getTypeName()} variant="outlined" />
                <Chip label={goal.status} color={isActive ? "success" : isCompleted ? "info" : "warning"} />
              </Stack>
              <Stack direction="row" spacing={1}>
                <IconButton onClick={() => toggleGoalStatus(goal.id)}>
                  {isActive ? <PauseIcon /> : <PlayIcon />}
                </IconButton>
                <IconButton onClick={() => navigate(`/goals/${goal.id}/edit`)} color="primary">
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => setDeleteDialogOpen(true)} color="error">
                  <DeleteIcon />
                </IconButton>
              </Stack>
            </Box>

            <Box sx={{ mb: 4 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {getTranslation(language, "progress_overview_text")}
              </Typography>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Typography variant="body2">{getTypeLabel()}</Typography>
                <Typography variant="body2" fontWeight="bold">{progress}%</Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={progress} 
                sx={{ height: 10, borderRadius: 5, mb: 2, bgcolor: alpha(categoryColor, 0.2), "& .MuiLinearProgress-bar": { bgcolor: categoryColor, borderRadius: 5 } }} 
              />
              <Button 
                variant="contained" 
                startIcon={<AddIcon />} 
                onClick={() => setProgressDialogOpen(true)} 
                disabled={!isActive} 
                fullWidth 
                sx={{ py: 1.5, bgcolor: categoryColor, "&:hover": { bgcolor: alpha(categoryColor, 0.8) } }}
              >
                {getTranslation(language, "add_progress_button")}
              </Button>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <CalendarIcon sx={{ color: theme.palette.primary.main }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">{getTranslation(language, "created_label")}</Typography>
                    <Typography variant="body2">{formatDate(goal.createdAt)}</Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <TrendingUpIcon sx={{ color: theme.palette.primary.main }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">{getTranslation(language, "target_label_details")}</Typography>
                    <Typography variant="body2">
                      {goal.target} {goal.type === "daily" ? getTranslation(language, "days_text") : goal.type === "count" ? getTranslation(language, "times_text") : getTranslation(language, "minutes_text")}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              {goal.endDate && (
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <ScheduleIcon sx={{ color: daysRemaining < 0 ? theme.palette.error.main : theme.palette.warning.main }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">{getTranslation(language, "deadline_label")}</Typography>
                      <Typography variant="body2" sx={{ color: daysRemaining < 0 ? theme.palette.error.main : daysRemaining < 3 ? theme.palette.warning.main : "text.primary" }}>
                        {formatDate(goal.endDate)} {daysRemaining !== null && `(${daysRemaining < 0 ? getTranslation(language, "overdue") : `${daysRemaining} ${getTranslation(language, "days_left_text")}`})`}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              )}
              {goal.xpEarned > 0 && (
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <TrophyIcon sx={{ color: theme.palette.warning.main }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">{getTranslation(language, "xp_earned_label")}</Typography>
                      <Typography variant="body2" color="warning.main" fontWeight="bold">+{goal.xpEarned} XP</Typography>
                    </Box>
                  </Box>
                </Grid>
              )}
              {goal.streak > 0 && (
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <CheckCircleIcon sx={{ color: theme.palette.success.main }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">{getTranslation(language, "current_streak_label")}</Typography>
                      <Typography variant="body2">{goal.streak} {getTranslation(language, "days_text")} {goal.streak >= 7 && "🔥"}</Typography>
                    </Box>
                  </Box>
                </Grid>
              )}
            </Grid>

            {goal.notes && (
              <>
                <Divider sx={{ my: 3 }} />
                <Typography variant="h6" gutterBottom>{getTranslation(language, "notes_label")}</Typography>
                <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>{goal.notes}</Typography>
              </>
            )}

            {goal.tags?.length > 0 && (
              <>
                <Divider sx={{ my: 3 }} />
                <Typography variant="h6" gutterBottom>{getTranslation(language, "tags_label_details")}</Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {goal.tags.map((tag) => <Chip key={tag} label={tag} size="small" variant="outlined" />)}
                </Stack>
              </>
            )}
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ borderRadius: 4, mb: 3, textAlign: "center", bgcolor: alpha(theme.palette.warning.main, 0.05) }}>
            <CardContent>
              <Avatar sx={{ width: 60, height: 60, mx: "auto", mb: 2, bgcolor: alpha(theme.palette.warning.main, 0.1) }}>
                <TrophyIcon sx={{ fontSize: 35, color: theme.palette.warning.main }} />
              </Avatar>
              <Typography variant="h3" fontWeight="bold" color="warning.main">+{goal.xpEarned || 20}</Typography>
              <Typography variant="body2" color="text.secondary">{getTranslation(language, "xp_from_goal_text")}</Typography>
            </CardContent>
          </Card>

          {goal.logs?.length > 0 && (
            <Card sx={{ borderRadius: 4 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <ScheduleIcon color="primary" /> {getTranslation(language, "recent_activity_text")}
                </Typography>
                <Stack spacing={1.5}>
                  {goal.logs.slice(-5).reverse().map((log, idx) => (
                    <Box key={idx} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 1, borderBottom: 1, borderColor: "divider" }}>
                      <Typography variant="body2">{new Date(log.date).toLocaleDateString()}</Typography>
                      <Chip label={`+${log.amount}`} size="small" sx={{ bgcolor: alpha(categoryColor, 0.1), color: categoryColor }} />
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          )}
        </Grid>
      </Grid>

      <Dialog open={progressDialogOpen} onClose={() => setProgressDialogOpen(false)}>
        <DialogTitle>{getTranslation(language, "add_progress_button")}</DialogTitle>
        <DialogContent>
          <TextField 
            autoFocus 
            margin="dense" 
            label={getTranslation(language, "amount_label")} 
            type="number" 
            fullWidth 
            value={progressAmount} 
            onChange={(e) => setProgressAmount(Number(e.target.value))} 
            inputProps={{ min: 1, step: goal.type === "time" ? 5 : 1 }} 
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setProgressDialogOpen(false)}>{getTranslation(language, "cancel_button")}</Button>
          <Button onClick={handleAddProgress} variant="contained" sx={{ bgcolor: categoryColor }}>
            {getTranslation(language, "add_button")}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog 
        open={deleteDialogOpen} 
        onClose={() => setDeleteDialogOpen(false)} 
        onConfirm={handleDelete} 
        title={getTranslation(language, "delete_goal_title")} 
        message={getTranslation(language, "confirm_delete_message")} 
      />
    </Box>
  );
};

export default GoalDetails;