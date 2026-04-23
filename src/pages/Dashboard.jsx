import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid, Paper, Typography, Box, Button, Avatar, useTheme, alpha, Chip, Stack, Container,
} from '@mui/material';
import {
  EmojiEvents as TrophyIcon, Whatshot as FireIcon, CheckCircle as CheckIcon,
  Flag as GoalIcon, Add as AddIcon, TrendingUp as TrendingUpIcon,
  Timeline as TimelineIcon, AccessTime as AccessTimeIcon, CalendarToday as CalendarIcon,
  RocketLaunch as RocketIcon,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, ResponsiveContainer,
} from 'recharts';
import { useGoalContext } from '../context/GoalContext';
import { useThemeContext } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { calculateProgress, calculateLevel } from '../utils/calculations';
import GoalCard from '../components/common/GoalCard';
import StatsCard from "../components/common/StatsCard";
import { getTranslation } from '../utils/translations';
import { getAllCategories } from '../utils/categories';

const Dashboard = () => {
  const navigate = useNavigate();
  const { goals, userStats } = useGoalContext();
  const { language } = useThemeContext();
  const { user } = useAuth();
  const theme = useTheme();

  const [greeting, setGreeting] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [greetingMessage, setGreetingMessage] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting(getTranslation(language, 'good_morning'));
      setGreetingMessage(getTranslation(language, 'morning_message'));
    } else if (hour < 17) {
      setGreeting(getTranslation(language, 'good_afternoon'));
      setGreetingMessage(getTranslation(language, 'afternoon_message'));
    } else {
      setGreeting(getTranslation(language, 'good_evening'));
      setGreetingMessage(getTranslation(language, 'evening_message'));
    }

    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, [language]);

  const activeGoals = goals?.filter(g => g.status === 'active') || [];
  const completedGoals = goals?.filter(g => g.status === 'completed') || [];

  const level = calculateLevel(userStats?.xpTotal || 0);
  const xpProgress = ((userStats?.xpTotal || 0) % 100);
  const overallProgress = activeGoals.length > 0
    ? Math.round(activeGoals.reduce((sum, goal) => sum + calculateProgress(goal.progress, goal.target), 0) / activeGoals.length)
    : 0;

  // Chart Data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  });

  const chartData = last7Days.map((day, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const completed = goals?.filter(g => {
      if (!g.logs) return false;
      return g.logs.some(log => new Date(log.date).toDateString() === date.toDateString());
    }).length || 0;
    return { day, completed };
  });

  // Category distribution 
  const categories = getAllCategories();
  const categoryColorMap = {};
  categories.forEach(cat => {
    categoryColorMap[cat.name] = cat.color;
  });

  const categoryData = {};
  goals?.forEach(goal => {
    if (goal.category) {
      categoryData[goal.category] = (categoryData[goal.category] || 0) + 1;
    }
  });
  
  const pieData = Object.entries(categoryData).map(([name, value]) => ({
    name,
    value,
    color: categoryColorMap[name] || theme.palette.primary.main,
  }));

  const getMotivationalQuote = () => {
    const quotes = [
      { text: getTranslation(language, 'quote1_text'), author: getTranslation(language, 'quote1_author') },
      { text: getTranslation(language, 'quote2_text'), author: getTranslation(language, 'quote2_author') },
      { text: getTranslation(language, 'quote3_text'), author: getTranslation(language, 'quote3_author') },
      { text: getTranslation(language, 'quote4_text'), author: getTranslation(language, 'quote4_author') },
      { text: getTranslation(language, 'quote5_text'), author: getTranslation(language, 'quote5_author') },
      { text: getTranslation(language, 'quote6_text'), author: getTranslation(language, 'quote6_author') },
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
  };

  const quote = getMotivationalQuote();

  return (
    <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2, md: 3 } }}>
      <Box sx={{ py: { xs: 2, md: 3 } }}>
        {/* Welcome Section */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Paper sx={{ p: { xs: 2, sm: 3, md: 4 }, mb: 4, borderRadius: 4, background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)` }}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2 }}>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                  <Avatar sx={{ width: { xs: 50, sm: 64 }, height: { xs: 50, sm: 64 }, bgcolor: theme.palette.primary.main }}>
                    <RocketIcon sx={{ fontSize: { xs: 28, sm: 32 } }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
                      {greeting}, {user?.name?.split(' ')[0] || getTranslation(language, 'user')}!
                    </Typography>
                    <Typography variant="body2" color="text.secondary">{greetingMessage}</Typography>
                  </Box>
                </Box>
              </Box>
              <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
                  <CalendarIcon sx={{ color: theme.palette.primary.main }} />
                  <Typography variant="body2">
                    {currentTime.toLocaleDateString(language === 'fa' ? 'fa-IR' : 'en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: { xs: 'flex-start', sm: 'flex-end' }, mt: 0.5 }}>
                  <AccessTimeIcon sx={{ color: theme.palette.secondary.main }} />
                  <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize: { xs: '1.5rem', sm: '2rem' }, fontFamily: 'monospace' }}>
                    {currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Typography variant="body2" sx={{ mt: 2, fontStyle: 'italic', color: 'text.secondary' }}>
              "{quote.text}" — {quote.author}
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mt: 2 }} flexWrap="wrap">
              <Chip icon={<GoalIcon />} label={`${activeGoals.length} ${getTranslation(language, 'active_chip')}`} size="small" color="primary" variant="outlined" />
              <Chip icon={<CheckIcon />} label={`${completedGoals.length} ${getTranslation(language, 'completed_chip')}`} size="small" color="success" variant="outlined" />
              <Chip icon={<FireIcon />} label={`${userStats?.streak || 0} ${getTranslation(language, 'streak_chip')}`} size="small" color="secondary" variant="outlined" />
              <Chip icon={<TrophyIcon />} label={`${getTranslation(language, 'level_prefix')} ${level}`} size="small" color="warning" variant="outlined" />
            </Stack>
          </Paper>
        </motion.div>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatsCard
              title={getTranslation(language, 'total_xp')}
              value={userStats?.xpTotal || 0}
              icon={<TrophyIcon />}
              color="warning"
              subtitle={`${getTranslation(language, 'level_prefix')} ${level}`}
              progress={xpProgress}
              onClick={() => navigate('/profile')}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatsCard
              title={getTranslation(language, 'day_streak')}
              value={userStats?.streak || 0}
              icon={<FireIcon />}
              color="error"
              suffix={getTranslation(language, 'days_suffix')}
              onClick={() => navigate('/goals')}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatsCard
              title={getTranslation(language, 'completed_goals')}
              value={completedGoals.length}
              icon={<CheckIcon />}
              color="success"
              onClick={() => navigate('/goals')}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <StatsCard
              title={getTranslation(language, 'active_goals')}
              value={activeGoals.length}
              icon={<GoalIcon />}
              color="primary"
              progress={overallProgress}
              onClick={() => navigate('/goals?filter=active')}
            />
          </Grid>
        </Grid>

        {/* Quick Actions */}
        <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4, borderRadius: 3 }}>
          <Typography variant="h6" gutterBottom>{getTranslation(language, 'quick_actions')}</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/goals/new')}>
              {getTranslation(language, 'create_new_goal')}
            </Button>
            <Button variant="outlined" startIcon={<GoalIcon />} onClick={() => navigate('/goals')}>
              {getTranslation(language, 'view_all_goals')}
            </Button>
            <Button variant="outlined" startIcon={<TrendingUpIcon />} onClick={() => navigate('/categories')}>
              {getTranslation(language, 'view_analytics')}
            </Button>
          </Stack>
        </Paper>

        {/* Charts Section */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <TimelineIcon color="primary" />
                {getTranslation(language, 'weekly_progress')}
              </Typography>
              <Box sx={{ height: { xs: 250, sm: 280 }, width: '100%', mt: 2 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={alpha(theme.palette.text.primary, 0.1)} />
                    <XAxis dataKey="day" stroke={theme.palette.text.secondary} tick={{ fontSize: 12 }} />
                    <YAxis stroke={theme.palette.text.secondary} tick={{ fontSize: 12 }} />
                    <RechartsTooltip />
                    <Area type="monotone" dataKey="completed" stroke={theme.palette.primary.main} fillOpacity={1} fill="url(#colorProgress)" />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <TrendingUpIcon color="primary" />
                {getTranslation(language, 'category_distribution')}
              </Typography>
              {pieData.length > 0 ? (
                <Box sx={{ height: { xs: 220, sm: 250 }, width: '100%', mt: 1 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value" label={({ name, percent }) => percent > 0.05 ? `${name} (${(percent * 100).toFixed(0)}%)` : ''} labelLine={false}>
                        {pieData.map((entry, index) => (<Cell key={index} fill={entry.color} />))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary" textAlign="center" py={5}>
                  {getTranslation(language, 'no_categories_yet')}
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>

        {/* Active Goals Section */}
        <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
            {getTranslation(language, 'active_goals_title')}
          </Typography>
          {activeGoals.length > 0 ? (
            <Grid container spacing={3}>
              {activeGoals.slice(0, 4).map((goal) => (
                <Grid size={{ xs: 12, md: 6 }} key={goal.id}>
                  <GoalCard goal={goal} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 3 }}>
              <Typography variant="h6" color="text.secondary">
                {getTranslation(language, 'no_active_goals')}
              </Typography>
              <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/goals/new')} sx={{ mt: 2 }}>
                {getTranslation(language, 'create_first_goal')}
              </Button>
            </Paper>
          )}
        </Paper>
      </Box>
    </Container>
  );
};

export default Dashboard;