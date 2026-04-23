import React, { useState, useMemo, useRef } from 'react';
import {
   Box, Paper, TextField, Tabs, Tab, Grid, FormControl,
   InputLabel, Select, MenuItem, Button, Stack,
   IconButton, Tooltip, InputAdornment 
} from "@mui/material";
import { 
  Search as SearchIcon, Add as AddIcon, Upload as ImportIcon,
  Download as ExportIcon, Clear as ClearIcon, Flag as GoalIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useGoalContext } from '../context/GoalContext';
import { useThemeContext } from '../context/ThemeContext';
import { getTranslation } from '../utils/translations';
import { exportGoalsToJSON, importGoalsFromJSON } from '../utils/calculations';
import GoalCard from '../components/common/GoalCard';
import EmptyState from '../components/common/EmptyState';
import PageHeader from '../components/common/PageHeader';
import { useSnackbar } from 'notistack';

const GoalsList = () => {
  const navigate = useNavigate();
  const { goals, importGoals } = useGoalContext();
  const { language } = useThemeContext();
  const { enqueueSnackbar } = useSnackbar();
  const fileInputRef = useRef(null);
  
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const filteredGoals = useMemo(() => {
    let filtered = [...goals];
    if (filter !== 'all') filtered = filtered.filter(goal => goal.status === filter);
    if (searchTerm) filtered = filtered.filter(goal => goal.title?.toLowerCase().includes(searchTerm.toLowerCase()));
    
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest': return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest': return new Date(a.createdAt) - new Date(b.createdAt);
        case 'progress-high': return (b.progress / b.target) - (a.progress / a.target);
        case 'progress-low': return (a.progress / a.target) - (b.progress / b.target);
        case 'alphabetical': return a.title?.localeCompare(b.title);
        default: return 0;
      }
    });
    return filtered;
  }, [goals, filter, searchTerm, sortBy]);

  const handleExport = () => {
    exportGoalsToJSON(goals);
    enqueueSnackbar(getTranslation(language, 'goals_export_success'), { variant: 'success' });
  };

  const handleImportFile = (event) => {
    const file = event.target.files[0];
    if (file) {
      importGoalsFromJSON(file, (importedGoals) => {
        importGoals(importedGoals);
        enqueueSnackbar(`${importedGoals.length} ${getTranslation(language, 'goals_import_success')}`, { variant: 'success' });
      });
    }
    event.target.value = null;
  };

  const getFilterCount = (status) => {
    if (status === 'all') return goals.length;
    return goals.filter(g => g.status === status).length;
  };

  return (
    <Box>
      <PageHeader title={getTranslation(language, 'goals_list_title')} subtitle={`${getFilterCount(filter)} ${getTranslation(language, 'goals_list_subtitle')}`} actionText={getTranslation(language, 'new_goal_button')} actionIcon={<AddIcon />} onAction={() => navigate('/goals/new')} pageIcon={<GoalIcon />} />

      <Paper sx={{ p: 3, mb: 4, borderRadius: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField fullWidth placeholder={getTranslation(language, 'search_goals_placeholder')} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} size="small" InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment>, endAdornment: searchTerm && <InputAdornment position="end"><IconButton size="small" onClick={() => setSearchTerm('')}><ClearIcon fontSize="small" /></IconButton></InputAdornment> }} />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <FormControl fullWidth size="small">
              <InputLabel>{getTranslation(language, 'sort_by_label')}</InputLabel>
              <Select value={sortBy} label={getTranslation(language, 'sort_by_label')} onChange={(e) => setSortBy(e.target.value)}>
                <MenuItem value="newest">{getTranslation(language, 'newest_option')}</MenuItem>
                <MenuItem value="oldest">{getTranslation(language, 'oldest_option')}</MenuItem>
                <MenuItem value="progress-high">{getTranslation(language, 'progress_high_option')}</MenuItem>
                <MenuItem value="progress-low">{getTranslation(language, 'progress_low_option')}</MenuItem>
                <MenuItem value="alphabetical">{getTranslation(language, 'alphabetical_option')}</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack direction="row" spacing={1} justifyContent="flex-end">
              <Tooltip title={getTranslation(language, 'import_goals_tooltip')}><Button variant="outlined" startIcon={<ImportIcon />} onClick={() => fileInputRef.current?.click()} size="small">{getTranslation(language, 'import')}</Button></Tooltip>
              <Tooltip title={getTranslation(language, 'export_goals_tooltip')}><Button variant="outlined" startIcon={<ExportIcon />} onClick={handleExport} size="small">{getTranslation(language, 'export')}</Button></Tooltip>
              <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept=".json" onChange={handleImportFile} />
            </Stack>
          </Grid>
        </Grid>

        <Box sx={{ mt: 3, borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={filter} onChange={(e, v) => setFilter(v)} variant="scrollable" scrollButtons="auto">
            <Tab label={`${getTranslation(language, 'all_tab')} (${getFilterCount('all')})`} value="all" />
            <Tab label={`${getTranslation(language, 'active_tab')} (${getFilterCount('active')})`} value="active" />
            <Tab label={`${getTranslation(language, 'paused_tab')} (${getFilterCount('paused')})`} value="paused" />
            <Tab label={`${getTranslation(language, 'completed_tab')} (${getFilterCount('completed')})`} value="completed" />
          </Tabs>
        </Box>
      </Paper>

      {filteredGoals.length > 0 ? (
        <Grid container spacing={3}>
          {filteredGoals.map((goal) => <Grid size={{ xs: 12, md: 6 }} key={goal.id}><GoalCard goal={goal} /></Grid>)}
        </Grid>
      ) : (
        <EmptyState title={getTranslation(language, 'no_goals_found')} message={getTranslation(language, 'create_first_goal_text')} showButton buttonText={getTranslation(language, 'new_goal_button')} buttonLink="/goals/new" />
      )}
    </Box>
  );
};

export default GoalsList;