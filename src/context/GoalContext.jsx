import React, { createContext, useContext, useState, useEffect } from 'react';
import { getGoals, saveGoals, getUserStats, saveUserStats } from '../utils/localStorage';
import { calculateProgress, calculateXP, updateStreak } from '../utils/calculations';

const GoalContext = createContext();

export const useGoalContext = () => {
  const context = useContext(GoalContext);
  if (!context) {
    throw new Error('useGoalContext must be used within GoalProvider');
  }
  return context;
};

export const GoalProvider = ({ children }) => {
  const [goals, setGoals] = useState([]);
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    try {
      const loadedGoals = getGoals();
      const loadedStats = getUserStats();
      setGoals(loadedGoals || []);
      setUserStats(loadedStats || { xpTotal: 0, streak: 0, completedCount: 0 });
    } catch (error) {
      console.error('Error loading data:', error);
      setGoals([]);
      setUserStats({ xpTotal: 0, streak: 0, completedCount: 0 });
    } finally {
      setLoading(false);
    }
  };

  const addGoal = (goal) => {
    const newGoal = {
      ...goal,
      id: Date.now().toString(),
      progress: 0,
      logs: [],
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      xpEarned: 0,
      streak: 0,
    };
    const updatedGoals = [...goals, newGoal];
    setGoals(updatedGoals);
    saveGoals(updatedGoals);
    return newGoal;
  };

  const updateGoal = (id, updates) => {
    const updatedGoals = goals.map(goal =>
      goal.id === id
        ? { ...goal, ...updates, updatedAt: new Date().toISOString() }
        : goal
    );
    setGoals(updatedGoals);
    saveGoals(updatedGoals);
  };

  const deleteGoal = (id) => {
    const updatedGoals = goals.filter(goal => goal.id !== id);
    setGoals(updatedGoals);
    saveGoals(updatedGoals);
  };

  const addProgress = (goalId, amount = 1) => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal || goal.status === 'completed') return;

    let newProgress;
    switch (goal.type) {
      case 'daily':
        newProgress = goal.progress + 1;
        break;
      case 'count':
        newProgress = goal.progress + amount;
        break;
      case 'time':
        newProgress = goal.progress + amount;
        break;
      default:
        newProgress = goal.progress + 1;
    }

    // اگر به target رسید یا گذشت، progress را برابر target کن
    const isCompleted = newProgress >= goal.target;
    const finalProgress = isCompleted ? goal.target : newProgress;
    const status = isCompleted ? 'completed' : goal.status;

    const newLog = {
      date: new Date().toISOString(),
      amount: amount,
      progress: finalProgress,
    };

    const newStreak = updateStreak(goal, new Date());

    const updatedGoal = {
      ...goal,
      progress: finalProgress,
      status,
      streak: newStreak,
      logs: [...(goal.logs || []), newLog],
      updatedAt: new Date().toISOString(),
    };

    // اگر کامل شده و قبلاً کامل نبوده
    if (isCompleted && goal.status !== 'completed') {
      const xpGain = calculateXP(goal);
      updatedGoal.xpEarned = xpGain;
      updateUserStats({ 
        xpTotal: (userStats?.xpTotal || 0) + xpGain,
        completedCount: (userStats?.completedCount || 0) + 1,
      });
    }

    if (newStreak > (userStats?.streak || 0)) {
      updateUserStats({ streak: newStreak });
    }

    updateGoal(goalId, updatedGoal);
  };

  const updateUserStats = (updates) => {
    const currentStats = userStats || { xpTotal: 0, streak: 0, completedCount: 0 };
    const newStats = { ...currentStats, ...updates };
    setUserStats(newStats);
    saveUserStats(newStats);
  };

  const toggleGoalStatus = (goalId) => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return;
    const newStatus = goal.status === 'active' ? 'paused' : 'active';
    updateGoal(goalId, { status: newStatus });
  };

  const completeGoal = (goalId) => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal || goal.status === 'completed') return;
    
    // اطمینان از اینکه progress برابر target باشد
    const xpGain = calculateXP(goal);
    updateGoal(goalId, { 
      status: 'completed', 
      progress: goal.target,  // مهم: progress را برابر target می‌کنیم
      xpEarned: xpGain 
    });
    
    updateUserStats({ 
      xpTotal: (userStats?.xpTotal || 0) + xpGain,
      completedCount: (userStats?.completedCount || 0) + 1 
    });
  };

  const importGoals = (importedGoals) => {
    const newGoals = importedGoals.map(goal => ({
      ...goal,
      id: Date.now() + Math.random().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      logs: goal.logs || [],
    }));
    const updatedGoals = [...goals, ...newGoals];
    setGoals(updatedGoals);
    saveGoals(updatedGoals);
  };

  return (
    <GoalContext.Provider
      value={{
        goals: goals || [],
        userStats: userStats || { xpTotal: 0, streak: 0, completedCount: 0 },
        loading,
        addGoal,
        updateGoal,
        deleteGoal,
        addProgress,
        toggleGoalStatus,
        completeGoal,
        updateUserStats,
        importGoals,
      }}
    >
      {children}
    </GoalContext.Provider>
  );
};