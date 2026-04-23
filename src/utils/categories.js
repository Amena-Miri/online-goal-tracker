const STORAGE_KEY = 'goalTracker_categories';

const DEFAULT_CATEGORIES = [
  { id: 'Health', name: 'Health', icon: '💪', color: '#10b981' },
  { id: 'Study', name: 'Study', icon: '📚', color: '#3b82f6' },
  { id: 'Work', name: 'Work', icon: '💼', color: '#f59e0b' },
  { id: 'Personal', name: 'Personal', icon: '🌟', color: '#8b5cf6' },
  { id: 'Fitness', name: 'Fitness', icon: '🏃', color: '#ef4444' },
  { id: 'Learning', name: 'Learning', icon: '🎓', color: '#06b6d4' },
];

export const getAllCategories = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  const custom = saved ? JSON.parse(saved) : [];
  return [...DEFAULT_CATEGORIES, ...custom];
};

export const saveCustomCategory = (category) => {
  const saved = localStorage.getItem(STORAGE_KEY);
  const custom = saved ? JSON.parse(saved) : [];
  const updated = [...custom, category];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const CATEGORY = () => {
  const categories = getAllCategories();
  const map = {};
  categories.forEach(cat => { map[cat.name] = [cat.icon, cat.color]; });
  return map;
};