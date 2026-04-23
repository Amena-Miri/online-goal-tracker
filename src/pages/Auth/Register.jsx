import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {  Box,  Paper,  Typography, TextField,  Button,
  InputAdornment,  IconButton,  Container,  Avatar,
  useTheme, alpha, Fade, Stepper, Step, StepLabel, Stack,
} from '@mui/material';
import { AppRegistration as RegisterIcon,
  Email as EmailIcon,  Lock as LockIcon,
  Person as PersonIcon,  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon, CloudUpload as UploadIcon,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useSnackbar } from 'notistack';
import { useThemeContext } from '../../context/ThemeContext';
import { getTranslation } from '../../utils/translations';
import logo from '../../assets/images/logo.png';

const steps = ['account_details', 'profile_setup'];

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { enqueueSnackbar } = useSnackbar();
  const theme = useTheme();
  const { language } = useThemeContext();
  
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    profilePicture: null,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: '' });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => handleChange('profilePicture', reader.result);
      reader.readAsDataURL(file);
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = getTranslation(language, 'name_required');
    if (!formData.email) newErrors.email = getTranslation(language, 'email_required');
    if (!formData.email.includes('@')) newErrors.email = getTranslation(language, 'invalid_email');
    if (!formData.password) newErrors.password = getTranslation(language, 'password_required');
    if (formData.password.length < 6) newErrors.password = getTranslation(language, 'password_min_length');
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = getTranslation(language, 'passwords_not_match');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setActiveStep(1);
  };

  const handleBack = () => setActiveStep(0);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await register(formData.email, formData.password, formData.name, formData.profilePicture);
      enqueueSnackbar(getTranslation(language, 'account_created'), { variant: 'success' });
      navigate('/login');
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
                {getTranslation(language, 'join_goaltracker')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {getTranslation(language, 'create_account_message')}
              </Typography>
            </Box>

            <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{getTranslation(language, label)}</StepLabel>
                </Step>
              ))}
            </Stepper>

            {activeStep === 0 ? (
              <Box>
                <TextField
                  fullWidth
                  label={getTranslation(language, 'full_name')}
                  margin="normal"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  error={!!errors.name}
                  helperText={errors.name}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  fullWidth
                  label={getTranslation(language, 'email_address')}
                  type="email"
                  margin="normal"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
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
                  onChange={(e) => handleChange('password', e.target.value)}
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

                <TextField
                  fullWidth
                  label={getTranslation(language, 'confirm_password')}
                  type={showPassword ? 'text' : 'password'}
                  margin="normal"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon color="primary" />
                      </InputAdornment>
                    ),
                  }}
                />

                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  onClick={handleNext}
                  sx={{ mt: 3, py: 1.5 }}
                >
                  {getTranslation(language, 'next')}
                </Button>
              </Box>
            ) : (
              <Box>
                <Box textAlign="center" mb={3}>
                  <Avatar
                    src={formData.profilePicture}
                    sx={{
                      width: 120,
                      height: 120,
                      mx: 'auto',
                      mb: 2,
                      border: `3px solid ${theme.palette.primary.main}`,
                    }}
                  >
                    {!formData.profilePicture && formData.name?.charAt(0)?.toUpperCase()}
                  </Avatar>
                  
                  <Button
                    variant="outlined"
                    component="label"
                    startIcon={<UploadIcon />}
                  >
                    {getTranslation(language, 'upload_profile_picture')}
                    <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                  </Button>
                  <Typography variant="caption" display="block" sx={{ mt: 1 }} color="text.secondary">
                    {getTranslation(language, 'optional_photo')}
                  </Typography>
                </Box>

                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={handleBack}
                    sx={{ py: 1.5 }}
                  >
                    {getTranslation(language, 'back')}
                  </Button>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={loading}
                    sx={{ py: 1.5 }}
                    startIcon={<RegisterIcon />}
                  >
                    {loading ? getTranslation(language, 'creating_account') : getTranslation(language, 'create_account')}
                  </Button>
                </Stack>
              </Box>
            )}

            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body2" color="text.secondary">
                {getTranslation(language, 'already_have_account')}{' '}
                <Link to="/login" style={{ color: theme.palette.primary.main, textDecoration: 'none' }}>
                  {getTranslation(language, 'sign_in')}
                </Link>
              </Typography>
            </Box>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
};

export default Register;