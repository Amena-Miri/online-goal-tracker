import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { SnackbarProvider } from 'notistack';
import { createAppTheme } from './theme/theme';
import { ThemeContextProvider, useThemeContext } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { GoalProvider } from './context/GoalContext';
import MainLayout from './layouts/MainLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Pages
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard';
import GoalsList from './pages/GoalsList';
import CreateGoal from './pages/CreateGoal';
import EditGoal from './pages/EditGoal';
import GoalDetails from './pages/GoalDetails';
import Categories from './pages/Categories';
import FocusTimer from './pages/FocusTimer';
import Settings from './pages/Settings';
import ProfilePage from './pages/ProfilePage';
import NotFound from './pages/NotFound';

const AppContent = () => {
  const { themeMode, language, customTheme } = useThemeContext();
  
  const theme = React.useMemo(() => {
    return createAppTheme(themeMode, language, customTheme);
  }, [themeMode, language, customTheme]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SnackbarProvider maxSnack={3} anchorOrigin={{ vertical: 'top', horizontal: 'right' }} autoHideDuration={3000}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/goals" element={
            <ProtectedRoute>
              <MainLayout>
                <GoalsList />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/goals/new" element={
            <ProtectedRoute>
              <MainLayout>
                <CreateGoal />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/goals/:id" element={
            <ProtectedRoute>
              <MainLayout>
                <GoalDetails />
              </MainLayout>
            </ProtectedRoute>
          } />

          <Route path="/goals/:id/edit" element={
            <ProtectedRoute>
              <MainLayout>
                <EditGoal />
              </MainLayout>
            </ProtectedRoute>
          } />

          <Route path="/categories" element={
            <ProtectedRoute>
              <MainLayout>
                <Categories />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/timer" element={
            <ProtectedRoute>
              <MainLayout>
                <FocusTimer />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/settings" element={
            <ProtectedRoute>
              <MainLayout>
                <Settings />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/profile" element={
            <ProtectedRoute>
              <MainLayout>
                <ProfilePage />
              </MainLayout>
            </ProtectedRoute>
          } />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </SnackbarProvider>
    </ThemeProvider>
  );
};

function App() {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <ThemeContextProvider>
        <AuthProvider>
          <GoalProvider>
            <AppContent />
          </GoalProvider>
        </AuthProvider>
      </ThemeContextProvider>
    </LocalizationProvider>
  );
}

export default App;