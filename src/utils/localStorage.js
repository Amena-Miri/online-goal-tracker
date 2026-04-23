const STORAGE_KEYS = {
  GOALS: 'goalTracker_goals',
  USER_STATS: 'goalTracker_userStats',
    CUSTOM_CATEGORIES: 'goalTracker_customCategories',
  DEFAULT_CATEGORIES: 'goalTracker_defaultCategories',
};

const defaultUserStats = {
  xpTotal: 0,
  streak: 0,
  completedCount: 0,
  lastActivityDate: null,
};

export const getGoals = () => {
  try {
    const goals = localStorage.getItem(STORAGE_KEYS.GOALS);
    return goals ? JSON.parse(goals) : [];
  } catch (error) {
    console.error('Error loading goals:', error);
    return [];
  }
};

export const saveGoals = (goals) => {
  try {
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals || []));
  } catch (error) {
    console.error('Error saving goals:', error);
  }
};

export const initDefaultCategories = (defaults) => {
  const existing = localStorage.getItem(STORAGE_KEYS.DEFAULT_CATEGORIES);

  if (!existing) {
    localStorage.setItem(
      STORAGE_KEYS.DEFAULT_CATEGORIES,
      JSON.stringify(defaults)
    );
  }
};

export const getAllCategories = () => {
  const defaults =
    JSON.parse(localStorage.getItem(STORAGE_KEYS.DEFAULT_CATEGORIES)) || [];

  const custom =
    JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_CATEGORIES)) || [];

  return [...defaults, ...custom];
};

export const saveCustomCategories = (categories) => {
  localStorage.setItem(
    STORAGE_KEYS.CUSTOM_CATEGORIES,
    JSON.stringify(categories || [])
  );
};

export const getUserStats = () => {
  try {
    const stats = localStorage.getItem(STORAGE_KEYS.USER_STATS);
    return stats ? JSON.parse(stats) : { ...defaultUserStats };
  } catch (error) {
    console.error('Error loading user stats:', error);
    return { ...defaultUserStats };
  }
};

export const saveUserStats = (stats) => {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_STATS, JSON.stringify(stats || defaultUserStats));
  } catch (error) {
    console.error('Error saving user stats:', error);
  }
};

export const clearAllData = () => {
  localStorage.clear();
};