import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {  Box,  Paper,  Typography,  TextField,
  Button,  InputAdornment,  IconButton,  Container,
  useTheme,  alpha,  Fade,
} from '@mui/material';
import {
  Email as EmailIcon,  Lock as LockIcon,
  Visibility as VisibilityIcon,  Login as LoginIcon,
  VisibilityOff as VisibilityOffIcon,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useSnackbar } from 'notistack';
import { useThemeContext } from '../../context/ThemeContext';
import { getTranslation } from '../../utils/translations';
import logo from '../../assets/images/logo.png';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const theme = useTheme();
  const { language } = useThemeContext();
  
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = getTranslation(language, 'email_required');
    if (!formData.password) newErrors.password = getTranslation(language, 'password_required');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await login(formData.email, formData.password);
      enqueueSnackbar(getTranslation(language, 'welcome_back'), { variant: 'success' });
      navigate('/dashboard');
    } catch (error) {
      enqueueSnackbar(error.message, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
      }}
    >
      <Container maxWidth="sm">
        <Fade in timeout={1000}>
          <Paper
            elevation={24}
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: 4,
              background: theme.palette.background.paper,
            }}
          >
            <Box textAlign="center" mb={4}>
              <Box
                component="img"
                src={logo}
                alt="Logo"
                sx={{
                  width: 120,
                  height: 120,
                  mb: 2,
                  mx: 'auto',
                  borderRadius: 2,
                }}
              />
              <Typography
                variant="h3"
                gutterBottom
                sx={{
                  fontWeight: 'bold',
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                {getTranslation(language, 'goaltracker')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {getTranslation(language, 'welcome_back_message')}
              </Typography>
            </Box>

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label={getTranslation(language, 'email_address')}
                type="email"
                margin="normal"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                error={!!errors.email}
                helperText={errors.email}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon color="primary" />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label={getTranslation(language, 'password')}
                type={showPassword ? 'text' : 'password'}
                margin="normal"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                error={!!errors.password}
                helperText={errors.password}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="primary" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                sx={{ mt: 3, mb: 2, py: 1.5 }}
                startIcon={<LoginIcon />}
              >
                {loading ? getTranslation(language, 'signing_in') : getTranslation(language, 'sign_in')}
              </Button>

              <Box sx={{ textAlign: 'center', mt: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  {getTranslation(language, 'no_account')}{' '}
                  <Link to="/register" style={{ color: theme.palette.primary.main, textDecoration: 'none' }}>
                    {getTranslation(language, 'sign_up')}
                  </Link>
                </Typography>
              </Box>
            </form>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
};

export default Login;