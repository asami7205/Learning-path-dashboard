import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { 
  Box, 
  CircularProgress, 
  CssBaseline,
  ThemeProvider,
  createTheme
} from '@mui/material';
import { styled } from '@mui/material/styles';

// Services
import authService from './services/auth';

// Components
import Header from './components/common/Header';
import Navigation from './components/common/Navigation';
import LoginForm from './components/auth/LoginForm';
import Dashboard from './components/dashboard/Dashboard';
import SkillDiscovery from './components/skills/SkillDiscovery';
import LearningPath from './components/learning-path/LearningPath';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Styled components
const AppContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  minHeight: '100vh',
  backgroundColor: theme.palette.background.default,
}));

const MainContent = styled(Box)(({ theme }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  marginLeft: 280, // Width of navigation drawer
  [theme.breakpoints.down('md')]: {
    marginLeft: 0,
  },
}));

const ContentArea = styled(Box)(({ theme }) => ({
  flex: 1,
  padding: theme.spacing(3),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
  },
}));

const LoadingContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  backgroundColor: theme.palette.background.default,
}));

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for existing session
    const token = localStorage.getItem('token');
    if (token) {
      verifyToken(token);
    } else {
      setLoading(false);
    }
  }, []);

  const verifyToken = async (token) => {
    try {
      const response = await authService.verifyToken(token);
      if (response.data.valid) {
        const userData = response.data.user;
        setUser(userData);
        authService.setAuthToken(token);
      }
    } catch (error) {
      console.error('Token verification failed:', error);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      const { token, user: userData } = response.data;
      
      localStorage.setItem('token', token);
      authService.setAuthToken(token);
      setUser(userData);
      
      navigate('/dashboard');
      return { success: true };
    } catch (error) {
      console.error('Login failed:', error);
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    authService.setAuthToken(null);
    setUser(null);
    navigate('/login');
  };

  if (loading) {
    return (
      <LoadingContainer>
        <CircularProgress size={60} />
      </LoadingContainer>
    );
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <AppContainer>
      <CssBaseline />
      <Navigation user={user} onLogout={handleLogout} />
      <MainContent>
        <Header user={user} onLogout={handleLogout} />
        <ContentArea>
          <Routes>
            <Route path="/dashboard" element={
              <ProtectedRoute user={user}>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/skills" element={
              <ProtectedRoute user={user}>
                <SkillDiscovery />
              </ProtectedRoute>
            } />
            <Route path="/learning-path" element={
              <ProtectedRoute user={user}>
                <LearningPath />
              </ProtectedRoute>
            } />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </ContentArea>
      </MainContent>
    </AppContainer>
  );
}

export default App;