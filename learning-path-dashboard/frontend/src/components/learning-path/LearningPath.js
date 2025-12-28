import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  LinearProgress,
  Chip,
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Slider,
  TextField,
  Alert,
  CircularProgress,
  IconButton,
  useTheme,
  Stepper,
  Step,
  StepLabel,
  StepContent,
} from '@mui/material';
import {
  Edit,
  Delete,
  Save,
  Close,
  TrendingUp,
  Schedule,
  School,
  ArrowUpward,
  ArrowDownward,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

import skillsService from '../../services/skills';
import progressService from '../../services/progress';

const StyledCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  borderRadius: 12,
  transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
  '&:hover': {
    boxShadow: theme.shadows[4],
  },
}));

const ProgressContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  mb: theme.spacing(2),
}));

const LearningPath = () => {
  const theme = useTheme();
  const [learningPath, setLearningPath] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [progressDialogOpen, setProgressDialogOpen] = useState(false);
  const [progressValue, setProgressValue] = useState(0);
  const [notes, setNotes] = useState('');
  const [updatingProgress, setUpdatingProgress] = useState(false);

  useEffect(() => {
    loadLearningPath();
  }, []);

  const loadLearningPath = async () => {
    try {
      setLoading(true);
      const data = await skillsService.getLearningPath();
      setLearningPath(data);
    } catch (err) {
      setError('Failed to load learning path');
      console.error('Learning path load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProgress = (skill) => {
    setSelectedSkill(skill);
    setProgressValue(skill.progress_percentage || 0);
    setNotes('');
    setProgressDialogOpen(true);
  };

  const handleSaveProgress = async () => {
    if (!selectedSkill) return;

    setUpdatingProgress(true);
    try {
      await progressService.updateProgress(selectedSkill.skill_id, {
        progress_percentage: progressValue,
        notes,
      });
      
      // Update local state
      setLearningPath(prev => 
        prev.map(skill => 
          skill.skill_id === selectedSkill.skill_id
            ? { ...skill, progress_percentage: progressValue }
            : skill
        )
      );
      
      setProgressDialogOpen(false);
      setSelectedSkill(null);
    } catch (err) {
      setError('Failed to update progress');
      console.error('Progress update error:', err);
    } finally {
      setUpdatingProgress(false);
    }
  };

  const handleRemoveSkill = async (skillId) => {
    try {
      await skillsService.removeFromLearningPath(skillId);
      setLearningPath(prev => prev.filter(skill => skill.skill_id !== skillId));
    } catch (err) {
      setError('Failed to remove skill');
      console.error('Remove skill error:', err);
    }
  };

  const handleMoveSkill = async (skillId, direction) => {
    const currentIndex = learningPath.findIndex(skill => skill.skill_id === skillId);
    if (currentIndex === -1) return;

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= learningPath.length) return;

    const newPriority = newIndex + 1;
    
    try {
      await skillsService.updateLearningPathPriority(skillId, newPriority);
      
      // Update local state
      const updatedPath = [...learningPath];
      const [movedSkill] = updatedPath.splice(currentIndex, 1);
      updatedPath.splice(newIndex, 0, movedSkill);
      
      // Update priorities
      updatedPath.forEach((skill, index) => {
        skill.priority = index + 1;
      });
      
      setLearningPath(updatedPath);
    } catch (err) {
      setError('Failed to move skill');
      console.error('Move skill error:', err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'in_progress':
        return 'warning';
      case 'enrolled':
        return 'info';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in_progress':
        return 'In Progress';
      case 'enrolled':
        return 'Not Started';
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
        My Learning Path
      </Typography>

      {learningPath.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <School sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No skills in your learning path yet
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Start by exploring and adding skills to your personalized learning journey
            </Typography>
            <Button
              variant="contained"
              startIcon={<School />}
              onClick={() => window.location.href = '/skills'}
            >
              Discover Skills
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {/* Learning Path Timeline */}
          <Grid item xs={12}>
            <Stepper orientation="vertical" sx={{ width: '100%' }}>
              {learningPath
                .sort((a, b) => a.priority - b.priority)
                .map((skill, index) => (
                <Step key={skill.skill_id} active={skill.progress_percentage > 0} completed={skill.progress_percentage === 100}>
                  <StepLabel
                    optional={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                        <Chip
                          label={getStatusLabel(skill.current_status)}
                          size="small"
                          color={getStatusColor(skill.current_status)}
                        />
                        <Chip
                          label={`${skill.progress_percentage}%`}
                          size="small"
                          variant="outlined"
                        />
                      </Box>
                    }
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar
                        src={skill.icon_url}
                        sx={{ width: 40, height: 40 }}
                      >
                        {skill.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {skill.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {skill.category} • {skill.difficulty_level}
                        </Typography>
                      </Box>
                    </Box>
                  </StepLabel>
                  
                  <StepContent>
                    <StyledCard>
                      <CardContent>
                        <Grid container spacing={3}>
                          <Grid item xs={12} md={8}>
                            <ProgressContainer>
                              <Box sx={{ flexGrow: 1 }}>
                                <Typography variant="body2" gutterBottom>
                                  Progress
                                </Typography>
                                <LinearProgress 
                                  variant="determinate" 
                                  value={skill.progress_percentage} 
                                  sx={{ height: 8, borderRadius: 4 }}
                                />
                              </Box>
                              <Typography variant="h6" sx={{ fontWeight: 600, minWidth: 60 }}>
                                {skill.progress_percentage}%
                              </Typography>
                            </ProgressContainer>

                            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Schedule fontSize="small" color="action" />
                                <Typography variant="body2" color="text.secondary">
                                  {skill.estimated_hours}h estimated
                                </Typography>
                              </Box>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <TrendingUp fontSize="small" color="action" />
                                <Typography variant="body2" color="text.secondary">
                                  {skill.time_spent_hours}h spent
                                </Typography>
                              </Box>
                            </Box>

                            <Box sx={{ display: 'flex', gap: 1 }}>
                              <Button
                                size="small"
                                variant="contained"
                                startIcon={<Edit />}
                                onClick={() => handleUpdateProgress(skill)}
                              >
                                Update Progress
                              </Button>
                            </Box>
                          </Grid>

                          <Grid item xs={12} md={4}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                              <IconButton
                                size="small"
                                onClick={() => handleMoveSkill(skill.skill_id, 'up')}
                                disabled={index === 0}
                                sx={{ alignSelf: 'center' }}
                              >
                                <ArrowUpward />
                              </IconButton>
                              
                              <Typography variant="caption" sx={{ textAlign: 'center' }}>
                                Priority {skill.priority}
                              </Typography>
                              
                              <IconButton
                                size="small"
                                onClick={() => handleMoveSkill(skill.skill_id, 'down')}
                                disabled={index === learningPath.length - 1}
                                sx={{ alignSelf: 'center' }}
                              >
                                <ArrowDownward />
                              </IconButton>
                            </Box>
                          </Grid>
                        </Grid>
                      </CardContent>
                      
                      <CardActions sx={{ justifyContent: 'space-between' }}>
                        <Button
                          size="small"
                          color="error"
                          startIcon={<Delete />}
                          onClick={() => handleRemoveSkill(skill.skill_id)}
                        >
                          Remove
                        </Button>
                      </CardActions>
                    </StyledCard>
                  </StepContent>
                </Step>
              ))}
            </Stepper>
          </Grid>
        </Grid>
      )}

      {/* Progress Update Dialog */}
      <Dialog
        open={progressDialogOpen}
        onClose={() => setProgressDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Update Progress - {selectedSkill?.name}
            </Typography>
            <IconButton onClick={() => setProgressDialogOpen(false)}>
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent dividers>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              Progress: {progressValue}%
            </Typography>
            <Slider
              value={progressValue}
              onChange={(e, value) => setProgressValue(value)}
              min={0}
              max={100}
              step={5}
              marks={[
                { value: 0, label: '0%' },
                { value: 25, label: '25%' },
                { value: 50, label: '50%' },
                { value: 75, label: '75%' },
                { value: 100, label: '100%' },
              ]}
              valueLabelDisplay="auto"
              sx={{ mt: 2 }}
            />
          </Box>

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Progress Notes (Optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="What did you learn? Any challenges or insights?"
            variant="outlined"
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setProgressDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleSaveProgress}
            variant="contained"
            startIcon={<Save />}
            disabled={updatingProgress}
          >
            {updatingProgress ? <CircularProgress size={24} /> : 'Save Progress'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Error Alert */}
      {error && (
        <Alert
          severity="error"
          sx={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1000 }}
          onClose={() => setError(null)}
        >
          {error}
        </Alert>
      )}
    </Box>
  );
};

export default LearningPath;