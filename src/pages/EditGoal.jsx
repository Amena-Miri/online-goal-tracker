import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { useSnackbar } from 'notistack';
import { useGoalContext } from '../context/GoalContext';
import GoalForm from '../components/common/GoalForm';
import PageHeader from '../components/common/PageHeader';
import { Edit as EditIcon } from '@mui/icons-material';
import { useThemeContext } from '../context/ThemeContext';
import { getTranslation } from '../utils/translations';

const EditGoal = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { goals, updateGoal } = useGoalContext();
  const { enqueueSnackbar } = useSnackbar();
  const { language } = useThemeContext();

  const goal = goals.find(g => g.id === id);

  if (!goal) {
    navigate('/goals');
    return null;
  }

  const handleUpdate = (data) => {
    updateGoal(id, data);
    enqueueSnackbar(getTranslation(language, ''), { variant: 'success' });
    navigate(`/goals/${id}`);
  };

  return (
    <Box>
      <PageHeader
        title={getTranslation(language, 'edit_goal_title')}
        subtitle={getTranslation(language, 'edit_goal_subtitle_text')}
        showBack
        backLink={`/goals/${id}`}
        pageIcon={<EditIcon />} 
      />

      <GoalForm 
        initialData={goal} 
        onSubmit={handleUpdate} 
        onCancel={() => navigate(`/goals/${id}`)}
        isEditing={true}
      />
    </Box>
  );
};

export default EditGoal;