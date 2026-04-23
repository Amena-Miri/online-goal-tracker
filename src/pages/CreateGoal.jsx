import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { useSnackbar } from 'notistack';
import { useGoalContext } from '../context/GoalContext';
import { useThemeContext } from '../context/ThemeContext';
import { getTranslation } from '../utils/translations';
import GoalForm from '../components/common/GoalForm';
import PageHeader from '../components/common/PageHeader';
import { Add as GoalIcon } from '@mui/icons-material';

const CreateGoal = () => {
  const navigate = useNavigate();
  const { addGoal } = useGoalContext();
  const { enqueueSnackbar } = useSnackbar();
  const { language } = useThemeContext();

  const handleCreate = (data) => {
    addGoal({
      ...data,
      id: Date.now().toString(),
      status: 'active',
      progress: 0,
      createdAt: new Date().toISOString(),
    });

    enqueueSnackbar(getTranslation(language, 'goal_created'), { variant: 'success' });
    navigate('/goals');
  };

  return (
    <Box>
      <PageHeader
        title={getTranslation(language, 'create_goal_title')}
        subtitle={getTranslation(language, 'create_goal_subtitle')}
        showBack
        backLink="/goals"
        pageIcon={<GoalIcon />} 
      />

      <GoalForm onSubmit={handleCreate} />
    </Box>
  );
};

export default CreateGoal;