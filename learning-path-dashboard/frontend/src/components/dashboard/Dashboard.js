import React, { useState, useEffect } from 'react';
import skillsService from '../../services/skills';
import progressService from '../../services/progress';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Container,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Button,
} from '@mui/material';
import {
  TrendingUp,
  School,
  Timeline,
  EmojiEvents,
  Schedule,
} from '@mui/icons-material';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useNavigate } from 'react-router-dom'; 
// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);


const Dashboard = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const data = await skillsService.getDashboard();
      setDashboardData(data);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Dashboard load error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg">
        <Alert severity="error" sx={{ mt: 3 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  if (!dashboardData) {
    return null;
  }

  const { user, learningPath, statistics, recentActivity } = dashboardData;

  // Calculate completion rate
  const completionRate = statistics.total_skills > 0 
    ? (statistics.completed_skills / statistics.total_skills) * 100 
    : 0;

  // Progress data for chart
  const progressData = {
    labels: ['Not Started', 'In Progress', 'Completed'],
    datasets: [
      {
        data: [
          statistics.not_started_skills,
          statistics.in_progress_skills,
          statistics.completed_skills,
        ],
        backgroundColor: ['#E2E8F0', '#FF6B6B', '#68D391'],
        borderWidth: 0,
      },
    ],
  };

  // Category progress data
  const categoryData = {
    labels: learningPath.slice(0, 5).map(skill => skill.name),
    datasets: [
      {
        label: 'Progress %',
        data: learningPath.slice(0, 5).map(skill => skill.progress_percentage),
        backgroundColor: '#FF6B6B',
        borderRadius: 4,
      },
    ],
  };

  // Recent activity timeline
  const activityData = {
    labels: recentActivity.slice(0, 7).map(activity => 
      new Date(activity.updated_at).toLocaleDateString()
    ),
    datasets: [
      {
        label: 'Progress Updates',
        data: recentActivity.slice(0, 7).map(activity => activity.progress_percentage),
        borderColor: '#FF6B6B',
        backgroundColor: 'rgba(255, 107, 107, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
  };

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      {/* Welcome Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          Welcome back, {user.name}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here's your learning progress overview
        </Typography>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="text.secondary" gutterBottom variant="body2">
                    Total Skills
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {statistics.total_skills}
                  </Typography>
                </Box>
                <School sx={{ fontSize: 40, color: 'primary.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="text.secondary" gutterBottom variant="body2">
                    Completed
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
                    {statistics.completed_skills}
                  </Typography>
                </Box>
                <EmojiEvents sx={{ fontSize: 40, color: 'success.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="text.secondary" gutterBottom variant="body2">
                    In Progress
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: 'secondary.main' }}>
                    {statistics.in_progress_skills}
                  </Typography>
                </Box>
                <Timeline sx={{ fontSize: 40, color: 'secondary.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="text.secondary" gutterBottom variant="body2">
                    Hours Spent
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {statistics.total_hours_spent}
                  </Typography>
                </Box>
                <Schedule sx={{ fontSize: 40, color: 'info.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Overall Progress
              </Typography>
              <Box sx={{ position: 'relative', height: 300 }}>
                <Doughnut
                  data={progressData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '70%',
                    plugins: {
                      legend: {
                        position: 'bottom',
                      },
                    },
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    textAlign: 'center',
                  }}
                >
                  <Typography variant="h3" sx={{ fontWeight: 700 }}>
                    {Math.round(completionRate)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Complete
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Skill Progress
              </Typography>
              <Box sx={{ height: 300 }}>
                <Bar data={categoryData} options={chartOptions} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Learning Path Overview */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Current Learning Path
              </Typography>
              <List>
                {learningPath.slice(0, 5).map((skill, index) => (
                  <React.Fragment key={skill.id}>
                    <ListItem
                      sx={{
                        px: 0,
                        py: 2,
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar
                          src={skill.icon_url}
                          sx={{
                            bgcolor: theme => theme.palette.primary.main,
                          }}
                        >
                          {skill.name.charAt(0)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={skill.name}
                        secondary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                            <Chip
                              label={skill.category}
                              size="small"
                              variant="outlined"
                            />
                            <Chip
                              label={skill.difficulty_level}
                              size="small"
                              color="default"
                            />
                          </Box>
                        }
                      />
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {skill.progress_percentage}%
                        </Typography>
                        <Box sx={{ width: 60, mt: 1 }}>
                          <CircularProgress
                            variant="determinate"
                            value={skill.progress_percentage}
                            size={20}
                            thickness={4}
                          />
                        </Box>
                      </Box>
                    </ListItem>
                    {index < Math.min(4, learningPath.length - 1) && <Divider />}
                  </React.Fragment>
                ))}
              </List>
              {learningPath.length > 5 && (
                <Box sx={{ textAlign: 'center', mt: 2 }}>
                  <Button variant="text" onClick={() => navigate('/learning-path')}>
                    View All Skills
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Recent Activity
              </Typography>
              <List>
                {recentActivity.slice(0, 5).map((activity, index) => (
                  <React.Fragment key={index}>
                    <ListItem sx={{ px: 0, py: 1.5 }}>
                      <ListItemText
                        primary={activity.name}
                        secondary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="caption">
                              {activity.progress_percentage}% complete
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(activity.updated_at).toLocaleDateString()}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < 4 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;