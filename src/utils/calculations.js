export const calculateProgress = (current, target) => {
  if (!target || target === 0) return 0;
  const percent = (current / target) * 100;
  return Math.min(100, Math.round(percent));
};

export const calculateXP = (goal, amount = 1) => {
  let baseXP = 20;
  
  if (goal.target > 30) baseXP = 50;
  else if (goal.target > 10) baseXP = 30;
  
  if (goal.streak && goal.streak >= 7) baseXP += 15;
  else if (goal.streak && goal.streak >= 3) baseXP += 5;
  
  return baseXP;
};

export const updateStreak = (goal, currentDate) => {
  const lastLog = goal.logs?.[goal.logs.length - 1];
  if (!lastLog) return 1;
  
  const lastDate = new Date(lastLog.date);
  const today = new Date(currentDate);
  const diffDays = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) return (goal.streak || 0) + 1;
  if (diffDays === 0) return goal.streak || 0;
  return 1;
};

export const calculateLevel = (xp) => {
  return Math.floor(xp / 100) + 1;
};

export const getCategoryStats = (goals) => {
  const stats = {};
  goals.forEach(goal => {
    if (!stats[goal.category]) {
      stats[goal.category] = { active: 0, completed: 0, total: 0, progress: 0 };
    }
    stats[goal.category].total++;
    if (goal.status === 'active') stats[goal.category].active++;
    if (goal.status === 'completed') stats[goal.category].completed++;
    stats[goal.category].progress = (stats[goal.category].completed / stats[goal.category].total) * 100;
  });
  return stats;
};

export const exportGoalsToJSON = (goals) => {
  try {
    const dataStr = JSON.stringify(goals, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `goals_export_${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    document.body.appendChild(linkElement);
    linkElement.click();
    document.body.removeChild(linkElement);
    return true;
  } catch (error) {
    console.error('Error exporting goals:', error);
    return false;
  }
};

export const importGoalsFromJSON = (file, callback) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const importedGoals = JSON.parse(e.target.result);
      if (Array.isArray(importedGoals)) {
        callback(importedGoals);
      } else {
        throw new Error('Invalid format: expected an array of goals');
      }
    } catch (error) {
      console.error('Error importing goals:', error);
      alert('Invalid file format. Please make sure the file contains valid goal data.');
    }
  };
  reader.onerror = () => {
    console.error('Error reading file');
    alert('Error reading file. Please try again.');
  };
  reader.readAsText(file);
};

export const getProgressColor = (progress) => {
  if (progress >= 80) return '#10b981'; 
  if (progress >= 50) return '#f59e0b'; 
  if (progress >= 20) return '#ef4444'; 
  return '#6b7280'; 
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'active': return '#10b981';
    case 'paused': return '#f59e0b';
    case 'completed': return '#3b82f6';
    default: return '#6b7280';
  }
};

export const formatTime = (minutes) => {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const getDaysRemaining = (endDate) => {
  if (!endDate) return null;
  const today = new Date();
  const end = new Date(endDate);
  const diffTime = end - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const getMotivationalMessage = (streak) => {
  if (streak >= 30) return "You're unstoppable! 🔥";
  if (streak >= 14) return "Amazing consistency! 🌟";
  if (streak >= 7) return "Great streak! Keep going! 💪";
  if (streak >= 3) return "Good start! Stay consistent! ✨";
  return "Every day counts! Start today! 🎯";
};
