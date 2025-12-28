import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
  Pagination,
  useTheme,
  IconButton,
} from '@mui/material';
import {
  Search,
  Add,
  Close,
  School,
  Schedule,
  TrendingUp,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

import skillsService from '../../services/skills';

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[8],
  },
}));

const SkillIcon = styled(Avatar)(({ theme }) => ({
  width: 48,
  height: 48,
  marginBottom: theme.spacing(2),
}));

const FilterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: 'white',
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[2],
  marginBottom: theme.spacing(3),
}));

const SkillDiscovery = () => {
  const theme = useTheme();
  const [skills, setSkills] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [skillDetails, setSkillDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const [enrollingSkill, setEnrollingSkill] = useState(null);
  const [enrollmentSuccess, setEnrollmentSuccess] = useState(false);

  const itemsPerPage = 12;

  useEffect(() => {
    loadCategories();
    loadSkills();
  }, [searchTerm, selectedCategory, selectedDifficulty, page]);

  const loadCategories = async () => {
    try {
      const data = await skillsService.getCategories();
      setCategories(data);
    } catch (err) {
      console.error('Failed to load categories:', err);
    }
  };

  const loadSkills = async () => {
    try {
      setLoading(true);
      const data = await skillsService.getAllSkills({
        search: searchTerm,
        category: selectedCategory,
        difficulty: selectedDifficulty,
        limit: itemsPerPage,
        offset: (page - 1) * itemsPerPage,
      });
      setSkills(data.skills);
      setTotalPages(Math.ceil(data.pagination.total / itemsPerPage));
    } catch (err) {
      setError('Failed to load skills');
      console.error('Skills load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSkillClick = async (skill) => {
    setSelectedSkill(skill);
    setDetailsLoading(true);
    try {
      const details = await skillsService.getSkillById(skill.id);
      setSkillDetails(details);
    } catch (err) {
      console.error('Failed to load skill details:', err);
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleEnroll = async (skillId) => {
    setEnrollingSkill(skillId);
    try {
      await skillsService.addToLearningPath(skillId);
      setEnrollmentSuccess(true);
      setTimeout(() => {
        setEnrollmentSuccess(false);
        setSelectedSkill(null);
        setSkillDetails(null);
      }, 2000);
    } catch (err) {
      console.error('Enrollment failed:', err);
      setError('Failed to enroll in skill');
    } finally {
      setEnrollingSkill(null);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner':
        return 'success';
      case 'intermediate':
        return 'warning';
      case 'advanced':
        return 'error';
      default:
        return 'default';
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedDifficulty('');
    setPage(1);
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
        Skill Discovery
      </Typography>

      {/* Filters */}
      <FilterContainer>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              placeholder="Search skills..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              InputProps={{
                startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
              variant="outlined"
              size="small"
            />
          </Grid>
          
          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Category</InputLabel>
              <Select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setPage(1);
                }}
                label="Category"
              >
                <MenuItem value="">All Categories</MenuItem>
                {categories.map((category) => (
                  <MenuItem key={category.category} value={category.category}>
                    {category.category} ({category.skill_count})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Difficulty</InputLabel>
              <Select
                value={selectedDifficulty}
                onChange={(e) => {
                  setSelectedDifficulty(e.target.value);
                  setPage(1);
                }}
                label="Difficulty"
              >
                <MenuItem value="">All Levels</MenuItem>
                <MenuItem value="beginner">Beginner</MenuItem>
                <MenuItem value="intermediate">Intermediate</MenuItem>
                <MenuItem value="advanced">Advanced</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={2}>
            <Button
              fullWidth
              variant="outlined"
              onClick={clearFilters}
              disabled={!searchTerm && !selectedCategory && !selectedDifficulty}
            >
              Clear Filters
            </Button>
          </Grid>
        </Grid>
      </FilterContainer>

      {/* Results Count */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary">
          Found {skills.length} skills
        </Typography>
      </Box>

      {/* Skills Grid */}
      <Grid container spacing={3}>
        {skills.map((skill) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={skill.id}>
            <StyledCard>
              <CardContent sx={{ flexGrow: 1 }}>
                <SkillIcon
                  src={skill.icon_url}
                  alt={skill.name}
                  sx={{
                    bgcolor: theme.palette.primary.main,
                  }}
                >
                  {skill.name.charAt(0)}
                </SkillIcon>
                
                <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                  {skill.name}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {skill.description}
                </Typography>

                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  <Chip
                    label={skill.category}
                    size="small"
                    variant="outlined"
                  />
                  <Chip
                    label={skill.difficulty_level}
                    size="small"
                    color={getDifficultyColor(skill.difficulty_level)}
                  />
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Schedule fontSize="small" color="action" />
                  <Typography variant="caption" color="text.secondary">
                    {skill.estimated_hours} hours
                  </Typography>
                </Box>

                {skill.enrollment_count > 0 && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <TrendingUp fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary">
                      {skill.enrollment_count} enrolled
                    </Typography>
                  </Box>
                )}
              </CardContent>
              
              <CardActions>
                <Button
                  size="small"
                  variant="contained"
                  fullWidth
                  onClick={() => handleSkillClick(skill)}
                >
                  View Details
                </Button>
              </CardActions>
            </StyledCard>
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(e, value) => setPage(value)}
            color="primary"
            size="large"
          />
        </Box>
      )}

      {/* Skill Details Modal */}
      <Dialog
        open={selectedSkill !== null}
        onClose={() => {
          setSelectedSkill(null);
          setSkillDetails(null);
          setEnrollmentSuccess(false);
        }}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              {selectedSkill?.name}
            </Typography>
            <IconButton
              onClick={() => {
                setSelectedSkill(null);
                setSkillDetails(null);
                setEnrollmentSuccess(false);
              }}
            >
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent dividers>
          {detailsLoading ? (
            <Box display="flex" justifyContent="center" p={3}>
              <CircularProgress />
            </Box>
          ) : (
            <Box>
              <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                <Chip
                  label={selectedSkill?.category}
                  size="small"
                  variant="outlined"
                />
                <Chip
                  label={selectedSkill?.difficulty_level}
                  size="small"
                  color={getDifficultyColor(selectedSkill?.difficulty_level)}
                />
              </Box>

              <Typography variant="body1" sx={{ mb: 2 }}>
                {skillDetails?.description || selectedSkill?.description}
              </Typography>

              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
                  Estimated Time: {selectedSkill?.estimated_hours} hours
                </Typography>
              </Box>

              {skillDetails?.prerequisites && skillDetails.prerequisites.length > 0 && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
                    Prerequisites:
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {skillDetails.prerequisites.map((prereq, index) => (
                      <Chip key={index} label={prereq} size="small" variant="outlined" />
                    ))}
                  </Box>
                </Box>
              )}

              {skillDetails?.tags && skillDetails.tags.length > 0 && (
                <Box>
                  <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600 }}>
                    Tags:
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {skillDetails.tags.map((tag, index) => (
                      <Chip key={index} label={tag} size="small" />
                    ))}
                  </Box>
                </Box>
              )}

              {enrollmentSuccess && (
                <Alert severity="success" sx={{ mt: 2 }}>
                  Successfully enrolled in {selectedSkill?.name}!
                </Alert>
              )}
            </Box>
          )}
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => handleEnroll(selectedSkill.id)}
            variant="contained"
            startIcon={<Add />}
            disabled={enrollingSkill === selectedSkill?.id || enrollmentSuccess}
          >
            {enrollingSkill === selectedSkill?.id ? (
              <CircularProgress size={24} />
            ) : (
              'Add to Learning Path'
            )}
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

export default SkillDiscovery;