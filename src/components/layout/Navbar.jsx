import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, IconButton,
  Drawer, List, ListItem, ListItemIcon,  ListItemText,
  Box,  useMediaQuery,  useTheme,  Avatar,  Menu,  MenuItem,
  Divider,  Badge, Tooltip, alpha,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,  Flag as GoalsIcon,
  Category as CategoriesIcon,  Settings as SettingsIcon,
  Add as AddIcon, Menu as MenuIcon,  Person as PersonIcon,
  Logout as LogoutIcon,  Brightness4 as DarkIcon, 
  Brightness7 as LightIcon,  EmojiEvents as TrophyIcon,
  Notifications as NotificationsIcon,  Timer as TimerIcon,
} from '@mui/icons-material';
import { useThemeContext } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { getTranslation } from '../../utils/translations';
import logo from '../../assets/images/logo.png';
import ListItemButton from '@mui/material/ListItemButton';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationsAnchor, setNotificationsAnchor] = useState(null);

  const { language, themeMode, toggleTheme, dir } = useThemeContext();
  const { user, logout } = useAuth();

  const menuItems = [
    { text: getTranslation(language, 'dashboard'), icon: <DashboardIcon />, path: '/dashboard' },
    { text: getTranslation(language, 'goals'), icon: <GoalsIcon />, path: '/goals' },
    { text: getTranslation(language, 'categories'), icon: <CategoriesIcon />, path: '/categories' },
    { text: getTranslation(language, 'focus_timer'), icon: <TimerIcon />, path: '/timer' },
    { text: getTranslation(language, 'settings'), icon: <SettingsIcon />, path: '/settings' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setDrawerOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    handleMenuClose();
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationsOpen = (event) => {
    setNotificationsAnchor(event.currentTarget);
  };

  const handleNotificationsClose = () => {
    setNotificationsAnchor(null);
  };

  const drawer = (
    <Box sx={{ width: 280 }} role="presentation">
      <Box sx={{ p: 3, textAlign: 'center', borderBottom: 1, borderColor: 'divider' }}>
        <Box
          component="img"
          src={logo}
          alt="Logo"
          sx={{
            width: 70,      
            height: 70,    
            mb: 1.5,
            mx: 'auto',
            borderRadius: 2,
          }}
        />
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
          GoalTracker
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {getTranslation(language, 'track_your_success')}
        </Typography>
      </Box>
      <List sx={{ px: 2, py: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
          <ListItemButton
            onClick={() => handleNavigation(item.path)}
            selected={location.pathname === item.path}
            sx={{
              my: 0.5,
              borderRadius: 2,
              '&.Mui-selected': {
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                color: 'primary.main',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.15),
                },
                '& .MuiListItemIcon-root': {
                  color: 'primary.main',
                },
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar 
        position="sticky" 
        elevation={0} 
        sx={{ backgroundColor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* Left Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isMobile && (
              <IconButton edge="start" onClick={() => setDrawerOpen(true)}>
                <MenuIcon />
              </IconButton>
            )}
            
            <Box 
              sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
              onClick={() => navigate('/dashboard')}
            >
              <Box
                component="img"
                src={logo}
                alt="Logo"
                sx={{
                  width: 40, 
                  height: 40,
                  mr: 1.5,
                  borderRadius: 1,
                }}
              />
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 'bold',
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                  display: { xs: 'none', sm: 'block' },
                }}
              >
                GoalTracker
              </Typography>
            </Box>
          </Box>

          {/* Center Section - Desktop Menu */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 1 }}>
              {menuItems.map((item) => (
                <Button
                  key={item.text}
                  startIcon={item.icon}
                  onClick={() => handleNavigation(item.path)}
                  sx={{
                    color: location.pathname === item.path ? 'primary.main' : 'text.primary',
                    fontWeight: location.pathname === item.path ? 600 : 400,
                    '&:hover': {
                      backgroundColor: alpha(theme.palette.primary.main, 0.05),
                    },
                  }}
                >
                  {item.text}
                </Button>
              ))}
            </Box>
          )}

          {/* Right Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* Notifications */}
            <IconButton color="primary" onClick={handleNotificationsOpen}>
              <Badge badgeContent={3} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>

            {/* Theme Toggle */}
            <Tooltip title={themeMode === 'dark' ? getTranslation(language, 'light_mode_tooltip') : getTranslation(language, 'dark_mode_tooltip')}>
              <IconButton onClick={toggleTheme}>
                {themeMode === 'dark' ? <LightIcon /> : <DarkIcon />}
              </IconButton>
            </Tooltip>

            {/* User Menu */}
            <Box>
              <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
                <Avatar 
                  src={user?.profilePicture}
                  sx={{ width: 40, height: 40, border: `2px solid ${theme.palette.primary.main}` }}
                >
                  {user?.name?.charAt(0)?.toUpperCase()}
                </Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                PaperProps={{ sx: { width: 280, mt: 1, borderRadius: 2, boxShadow: theme.shadows[3] } }}
              >
                <Box sx={{ px: 2, py: 1.5 }}>
                  <Typography variant="subtitle1" fontWeight="bold">{user?.name || getTranslation(language, 'user')}</Typography>
                  <Typography variant="body2" color="text.secondary">{user?.email}</Typography>
                </Box>
                <Divider />
                <MenuItem onClick={() => { navigate('/profile'); handleMenuClose(); }}>
                  <ListItemIcon><PersonIcon fontSize="small" /></ListItemIcon>
                  {getTranslation(language, 'profile_menu')}
                </MenuItem>
                <MenuItem onClick={() => { navigate('/dashboard'); handleMenuClose(); }}>
                  <ListItemIcon><DashboardIcon fontSize="small" /></ListItemIcon>
                  {getTranslation(language, 'dashboard_menu')}
                </MenuItem>
                <MenuItem onClick={() => { navigate('/settings'); handleMenuClose(); }}>
                  <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
                  {getTranslation(language, 'settings_menu')}
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                  <ListItemIcon><LogoutIcon fontSize="small" color="error" /></ListItemIcon>
                  {getTranslation(language, 'logout')}
                </MenuItem>
              </Menu>
            </Box>

            {/* New Goal Button */}
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate('/goals/new')}
              sx={{ display: { xs: 'none', sm: 'flex' }, borderRadius: 2, textTransform: 'none' }}
            >
              {getTranslation(language, 'new_goal')}
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notificationsAnchor}
        open={Boolean(notificationsAnchor)}
        onClose={handleNotificationsClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        PaperProps={{ sx: { width: 320, mt: 1, borderRadius: 2 } }}
      >
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="subtitle1" fontWeight="bold">
            {getTranslation(language, 'notifications_title')}
          </Typography>
        </Box>
        <MenuItem onClick={handleNotificationsClose}>
          <Box>
            <Typography variant="body2" fontWeight="medium">
              🎯 {getTranslation(language, 'goal_completed_notif')}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {getTranslation(language, 'goal_completed_message')}
            </Typography>
          </Box>
        </MenuItem>
        <MenuItem onClick={handleNotificationsClose}>
          <Box>
            <Typography variant="body2" fontWeight="medium">
              🔥 {getTranslation(language, 'streak_achieved_notif')}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {getTranslation(language, 'streak_message_notif')}
            </Typography>
          </Box>
        </MenuItem>
        <MenuItem onClick={handleNotificationsClose}>
          <Box>
            <Typography variant="body2" fontWeight="medium">
              ⭐ {getTranslation(language, 'new_badge_notif')}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {getTranslation(language, 'badge_message_notif')}
            </Typography>
          </Box>
        </MenuItem>
      </Menu>

      {/* Mobile Drawer */}
      <Drawer 
        anchor={dir === 'rtl' ? 'right' : 'left'}
        open={drawerOpen} 
        onClose={() => setDrawerOpen(false)}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;