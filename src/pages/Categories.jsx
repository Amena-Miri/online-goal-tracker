import React, { useState, useEffect } from 'react';
import {
  Box, Grid, Paper, Typography, Card, CardContent, LinearProgress,
  Chip, Button, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, IconButton, Stack, useTheme, alpha
} from '@mui/material';
import { Add as AddIcon, Close as CloseIcon, PieChart as PieChartIcon } from '@mui/icons-material';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { useGoalContext } from '../context/GoalContext';
import { getCategoryStats } from '../utils/calculations';
import PageHeader from '../components/common/PageHeader';
import { useSnackbar } from 'notistack';
import { useThemeContext } from '../context/ThemeContext';
import { getTranslation } from '../utils/translations';
import { getAllCategories, saveCustomCategory } from '../utils/categories';

const Categories = () => {
  const { goals } = useGoalContext();
  const { enqueueSnackbar } = useSnackbar();
  const { language } = useThemeContext();
  const theme = useTheme();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: '', icon: '📌', color: '#6366f1' });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = () => {
    setCategories(getAllCategories());
  };

  const categoryStats = getCategoryStats(goals);

  const getProgress = (name) => {
    const stats = categoryStats[name];
    return stats?.total ? (stats.completed / stats.total) * 100 : 0;
  };

  const pieData = Object.entries(categoryStats).map(([name, stats]) => ({
    name,
    value: stats.total,
    color: categories.find((c) => c.name === name)?.color || theme.palette.primary.main,
  }));

  const handleCreateCategory = () => {
    if (!newCategory.name.trim()) {
      enqueueSnackbar(getTranslation(language, 'category_name_required'), { variant: 'error' });
      return;
    }
    
    const exists = categories.some(c => c.name.toLowerCase() === newCategory.name.toLowerCase());
    if (exists) {
      enqueueSnackbar(getTranslation(language, 'category_exists'), { variant: 'error' });
      return;
    }
    
    const category = { 
      id: newCategory.name.toLowerCase().replace(/\s/g, '_'), 
      name: newCategory.name, 
      icon: newCategory.icon, 
      color: newCategory.color 
    };
    saveCustomCategory(category);
    loadCategories();
    setDialogOpen(false);
    setNewCategory({ name: '', icon: '📌', color: '#6366f1' });
    enqueueSnackbar(getTranslation(language, 'category_created'), { variant: 'success' });
  };

  return (
    <Box>
      <PageHeader
        title={getTranslation(language, 'categories')}
        subtitle={`${categories.length} ${getTranslation(language, 'total_categories')}`}
        actionText={getTranslation(language, 'new_category')}
        actionIcon={<AddIcon />}
        onAction={() => setDialogOpen(true)}
        pageIcon={<PieChartIcon />}
      />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Grid container spacing={3}>
            {categories.map((category) => {
              const stats = categoryStats[category.name] || { active: 0, completed: 0, total: 0 };
              const progress = getProgress(category.name);

              return (
                <Grid size={{ xs: 12, sm: 6 }} key={category.id}>
                  <Card sx={{ borderRadius: 3, height: '100%', border: `1px solid ${alpha(category.color, 0.2)}`, transition: '0.2s' }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: alpha(category.color, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', mr: 2 }}>
                          <Typography fontSize={24}>
                            {category.icon}
                          </Typography>
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="subtitle1" fontWeight="bold">
                            {category.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {stats.total} {getTranslation(language, 'total_goals')}
                          </Typography>
                        </Box>
                        <Chip label={`${Math.round(progress)}%`} size="small" sx={{ bgcolor: alpha(category.color, 0.15), color: category.color }} />
                      </Box>
                      <LinearProgress variant="determinate" value={progress} sx={{ height: 8, borderRadius: 4, mb: 2, bgcolor: alpha(category.color, 0.15), '& .MuiLinearProgress-bar': { bgcolor: category.color } }} />
                      <Stack direction="row" justifyContent="space-between">
                        <Box textAlign="center">
                          <Typography variant="h6" fontWeight="bold" color="success.main">{stats.completed}</Typography>
                          <Typography variant="caption">{getTranslation(language, 'completed')}</Typography>
                        </Box>
                        <Box textAlign="center">
                          <Typography variant="h6" fontWeight="bold" color="warning.main">{stats.active}</Typography>
                          <Typography variant="caption">{getTranslation(language, 'active')}</Typography>
                        </Box>
                        <Box textAlign="center">
                          <Typography variant="h6" fontWeight="bold">{Math.round(progress)}%</Typography>
                          <Typography variant="caption">{getTranslation(language, 'rate')}</Typography>
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Paper sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <PieChartIcon color="primary" /> {getTranslation(language, 'category_distribution')}
            </Typography>
            {pieData.length > 0 ? (
              <Box sx={{ height: 280 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} dataKey="value" label={({ name, percent }) => percent > 0.05 ? `${name} (${(percent * 100).toFixed(0)}%)` : ''} labelLine={false}>
                      {pieData.map((entry, i) => (<Cell key={i} fill={entry.color} />))}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            ) : (
              <Typography textAlign="center" py={10} color="text.secondary">{getTranslation(language, 'no_category_data')}</Typography>
            )}
          </Paper>
        </Grid>
      </Grid>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {getTranslation(language, 'create_new_category')}
          <IconButton onClick={() => setDialogOpen(false)}><CloseIcon /></IconButton>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            <TextField 
                label={getTranslation(language, 'category_name')} 
                fullWidth value={newCategory.name} onChange={(e) => 
                setNewCategory({ ...newCategory, name: e.target.value })} autoFocus 
            />
            <TextField 
              label={getTranslation(language, 'category_icon')} 
              fullWidth value={newCategory.icon} onChange={(e) => 
                setNewCategory({ ...newCategory, icon: e.target.value })}
               placeholder="📌" helperText={getTranslation(language, 'icon_helper')} 
            />
            <Box>
              <Typography variant="subtitle2" gutterBottom>{getTranslation(language, 'category_color')}</Typography>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: newCategory.color, border: `2px solid ${theme.palette.divider}` }} />
                <TextField type="color" value={newCategory.color} onChange={(e) => setNewCategory({ ...newCategory, color: e.target.value })} sx={{ width: 80 }} />
                <TextField value={newCategory.color} onChange={(e) => setNewCategory({ ...newCategory, color: e.target.value })} size="small" label="Hex" sx={{ flex: 1 }} />
              </Stack>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button onClick={() => setDialogOpen(false)} variant="outlined">{getTranslation(language, 'cancel')}</Button>
          <Button onClick={handleCreateCategory} variant="contained" startIcon={<AddIcon />}>{getTranslation(language, 'create')}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Categories;