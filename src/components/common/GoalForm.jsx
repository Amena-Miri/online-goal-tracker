import React, { useState } from 'react';
import {
  Box, Paper, Typography, TextField, Button, Grid, Stack, Stepper, Step, StepLabel,
  InputAdornment, FormHelperText, Chip, useTheme, alpha
} from '@mui/material';
import {
  Flag as FlagIcon, TrendingUp as TrendingUpIcon, Notes as NotesIcon,
  Add as AddIcon, CheckCircle as CheckCircleIcon,
  Send as SendIcon, Save as SaveIcon, ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers';
import { useSnackbar } from 'notistack';
import { useThemeContext } from '../../context/ThemeContext';
import { getTranslation } from '../../utils/translations';
import { getAllCategories } from '../../utils/categories';

const GOAL_TYPES = [
  { id: 'daily', name: 'Daily Habit', icon: '📅', unit: 'days', step: 1 },
  { id: 'count', name: 'Count-based', icon: '🔢', unit: 'times', step: 1 },
  { id: 'time', name: 'Time-based', icon: '⏱️', unit: 'minutes', step: 5 },
];

const STEPS = ['basic_info', 'goal_details', 'additional'];

const GoalForm = ({ initialData = null, onSubmit, onCancel, isEditing = false }) => {
  const theme = useTheme();
  const { language } = useThemeContext();
  const { enqueueSnackbar } = useSnackbar();

  const [activeStep, setActiveStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [tagInput, setTagInput] = useState('');

  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    category: initialData?.category || '',
    type: initialData?.type || 'daily',
    target: initialData?.target || '',
    startDate: initialData?.startDate ? new Date(initialData.startDate) : new Date(),
    endDate: initialData?.endDate ? new Date(initialData.endDate) : null,
    notes: initialData?.notes || '',
    tags: initialData?.tags || [],
  });

  const categories = getAllCategories();
  const selectedType = GOAL_TYPES.find(t => t.id === formData.type);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) delete errors[field];
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 0) {
      if (!formData.title.trim()) newErrors.title = getTranslation(language, 'title_required');
      if (!formData.category) newErrors.category = getTranslation(language, 'category_required');
    }
    if (step === 1) {
      if (!formData.target || formData.target <= 0) newErrors.target = getTranslation(language, 'target_required');
      if (formData.endDate && formData.endDate < formData.startDate) newErrors.endDate = getTranslation(language, 'end_date_error');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => validateStep(activeStep) && setActiveStep(prev => prev + 1);
  const handleBack = () => setActiveStep(prev => prev - 1);

  const handleSubmit = () => {
    if (validateStep(0) && validateStep(1)) {
      onSubmit({
        ...formData,
        target: Number(formData.target),
        startDate: formData.startDate.toISOString(),
        endDate: formData.endDate?.toISOString() || null,
      });
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      handleChange('tags', [...formData.tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const renderBasicInfo = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <TextField fullWidth label={getTranslation(language, 'goal_title_label')} value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)} error={!!errors.title} helperText={errors.title}
          InputProps={{ startAdornment: <InputAdornment position="start"><FlagIcon /></InputAdornment> }} />
      </Grid>
      <Grid item xs={12}>
        <Typography variant="subtitle2" gutterBottom>{getTranslation(language, 'choose_category_label')}</Typography>
        <Grid container spacing={2}>
          {categories.map((cat) => {
            const isSelected = formData.category === cat.name;
            return (
              <Grid size={{ xs: 6, sm: 4, md: 3 }} key={cat.id}>
                <Paper onClick={() => handleChange('category', cat.name)} sx={{
                  cursor: 'pointer', p: 1.5, textAlign: 'center', borderRadius: 2,
                  border: `1px solid ${isSelected ? cat.color : alpha(cat.color, 0.2)}`,
                  bgcolor: isSelected ? alpha(cat.color, 0.1) : 'transparent',
                  '&:hover': { bgcolor: alpha(cat.color, 0.05) }
                }}>
                  <Typography variant="h5">{cat.icon}</Typography>
                  <Typography variant="caption">{cat.name}</Typography>
                  {isSelected && <CheckCircleIcon sx={{ fontSize: 16, color: cat.color, ml: 0.5 }} />}
                </Paper>
              </Grid>
            );
          })}
        </Grid>
        {errors.category && <FormHelperText error>{errors.category}</FormHelperText>}
      </Grid>
    </Grid>
  );

  const renderGoalDetails = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="subtitle2" gutterBottom>{getTranslation(language, 'goal_type_label')}</Typography>
        <Stack direction="row" spacing={2} flexWrap="wrap">
          {GOAL_TYPES.map((type) => {
            const isSelected = formData.type === type.id;
            return (
              <Paper key={type.id} onClick={() => handleChange('type', type.id)} sx={{
                cursor: 'pointer', p: 1.5, textAlign: 'center', minWidth: 100, borderRadius: 2,
                border: `1px solid ${isSelected ? theme.palette.primary.main : alpha(theme.palette.primary.main, 0.2)}`,
                bgcolor: isSelected ? alpha(theme.palette.primary.main, 0.1) : 'transparent'
              }}>
                <Typography variant="h5">{type.icon}</Typography>
                <Typography variant="caption">{type.name}</Typography>
              </Paper>
            );
          })}
        </Stack>
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField fullWidth type="number" label={`${getTranslation(language, 'target_label')} (${selectedType?.unit})`}
          value={formData.target} onChange={(e) => handleChange('target', e.target.value)}
          error={!!errors.target} helperText={errors.target}
          InputProps={{ startAdornment: <InputAdornment position="start"><TrendingUpIcon /></InputAdornment> }} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <DatePicker label={getTranslation(language, 'start_date_label')} value={formData.startDate}
          onChange={(date) => handleChange('startDate', date)} slotProps={{ textField: { fullWidth: true } }} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <DatePicker label={getTranslation(language, 'end_date_label')} value={formData.endDate}
          onChange={(date) => handleChange('endDate', date)} slotProps={{ textField: { fullWidth: true } }} />
        {errors.endDate && <FormHelperText error>{errors.endDate}</FormHelperText>}
      </Grid>
    </Grid>
  );

  const renderAdditionalSettings = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="subtitle2" gutterBottom>{getTranslation(language, 'tags_label')}</Typography>
        <Stack direction="row" spacing={1} mb={1}>
          <TextField size="small" placeholder={getTranslation(language, 'add_tags_placeholder')} value={tagInput}
            onChange={(e) => setTagInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleAddTag()} fullWidth />
          <Button variant="outlined" onClick={handleAddTag} startIcon={<AddIcon />}>{getTranslation(language, 'add_button')}</Button>
        </Stack>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {formData.tags.map(tag => <Chip key={tag} label={tag} onDelete={() => handleChange('tags', formData.tags.filter(t => t !== tag))} size="small" />)}
        </Stack>
      </Grid>
      <Grid item xs={12}>
        <TextField fullWidth multiline rows={4} label={getTranslation(language, 'notes_reflections_label')}
          value={formData.notes} onChange={(e) => handleChange('notes', e.target.value)}
          InputProps={{ startAdornment: <InputAdornment position="start"><NotesIcon /></InputAdornment> }} />
      </Grid>
    </Grid>
  );

  const renderStepContent = (step) => {
    if (step === 0) return renderBasicInfo();
    if (step === 1) return renderGoalDetails();
    return renderAdditionalSettings();
  };

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 4 }}>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {isEditing ? getTranslation(language, 'edit_goal_subtitle_text') : getTranslation(language, 'create_goal_subtitle')}
      </Typography>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {STEPS.map((label) => <Step key={label}><StepLabel>{getTranslation(language, label)}</StepLabel></Step>)}
      </Stepper>

      <Box sx={{ mb: 4 }}>{renderStepContent(activeStep)}</Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button onClick={onCancel} variant="outlined" startIcon={<ArrowBackIcon />}>
          {getTranslation(language, 'cancel_button')}
        </Button>
        <Box>
          {activeStep > 0 && (
            <Button onClick={handleBack} sx={{ mr: 1 }}>
              {getTranslation(language, 'back_button')}
            </Button>
          )}
          {activeStep === STEPS.length - 1 ? (
            <Button variant="contained" onClick={handleSubmit} startIcon={<SendIcon />}>
              {isEditing ? getTranslation(language, 'update_goal_button') : getTranslation(language, 'create_goal_button')}
            </Button>
          ) : (
            <Button variant="contained" onClick={handleNext} startIcon={<SaveIcon />}>
              {getTranslation(language, 'next_button')}
            </Button>
          )}
        </Box>
      </Box>
    </Paper>
  );
};

export default GoalForm;