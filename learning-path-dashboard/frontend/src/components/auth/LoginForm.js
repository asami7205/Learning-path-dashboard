import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  Container,
  Paper,
  CircularProgress,
  Link,
} from '@mui/material';
import { styled } from '@mui/material/styles';

const LoginContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  padding: theme.spacing(2),
}));

const LoginCard = styled(Card)(({ theme }) => ({
  maxWidth: 400,
  width: '100%',
  borderRadius: 16,
  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
}));

const StyledButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: theme.spacing(1.5, 4),
  borderRadius: 8,
  fontWeight: 600,
  '&:hover': {
    background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
  },
}));

const DemoCredentials = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  marginTop: theme.spacing(2),
  backgroundColor: theme.palette.grey[50],
  borderRadius: 8,
}));

const LoginForm = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await onLogin(credentials);
      if (!result.success) {
        setError(result.message || 'Login failed');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (email) => {
    setCredentials({ email, password: 'demo123' });
  };

  return (
    <LoginContainer>
      <LoginCard>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#2D3748' }}>
              Learning Path Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Track your skills and accelerate your growth
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              value={credentials.email}
              onChange={handleChange}
              required
              margin="normal"
              variant="outlined"
              disabled={loading}
            />
            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={credentials.password}
              onChange={handleChange}
              required
              margin="normal"
              variant="outlined"
              disabled={loading}
            />
            <StyledButton
              type="submit"
              fullWidth
              disabled={loading}
              sx={{ mt: 3, mb: 2 }}
            >
              {loading ? <CircularProgress size={24} /> : 'Sign In'}
            </StyledButton>
          </Box>

          <DemoCredentials elevation={0}>
            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
              Demo Credentials:
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link
                component="button"
                variant="body2"
                onClick={() => handleDemoLogin('admin@demo.com')}
                sx={{ textAlign: 'left' }}
              >
                admin@demo.com / demo123
              </Link>
              <Link
                component="button"
                variant="body2"
                onClick={() => handleDemoLogin('sarah@demo.com')}
                sx={{ textAlign: 'left' }}
              >
                sarah@demo.com / demo123
              </Link>
              <Link
                component="button"
                variant="body2"
                onClick={() => handleDemoLogin('mike@demo.com')}
                sx={{ textAlign: 'left' }}
              >
                mike@demo.com / demo123
              </Link>
            </Box>
          </DemoCredentials>
        </CardContent>
      </LoginCard>
    </LoginContainer>
  );
};

export default LoginForm;