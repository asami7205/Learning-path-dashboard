import api from './api';

const skillsService = {
  // Get all skills with filtering
  getAllSkills: async (filters = {}) => {
    const params = new URLSearchParams();
    
    if (filters.category) params.append('category', filters.category);
    if (filters.difficulty) params.append('difficulty', filters.difficulty);
    if (filters.search) params.append('search', filters.search);
    if (filters.limit) params.append('limit', filters.limit);
    if (filters.offset) params.append('offset', filters.offset);
    
    const response = await api.get(`/skills?${params}`);
    return response.data;
  },

  // Get skill by ID
  getSkillById: async (skillId) => {
    const response = await api.get(`/skills/${skillId}`);
    return response.data;
  },

  // Get skill categories
  getCategories: async () => {
    const response = await api.get('/skills/categories');
    return response.data;
  },

  // Get popular skills
  getPopularSkills: async (limit = 10) => {
    const response = await api.get(`/skills/popular?limit=${limit}`);
    return response.data;
  },

  // Get user's learning path
  getLearningPath: async () => {
    const response = await api.get('/users/learning-path');
    return response.data;
  },

  // Add skill to learning path
  addToLearningPath: async (skillId, priority = 1, targetCompletionDate = null, notes = '') => {
    const response = await api.post('/users/learning-path', {
      skillId,
      priority,
      targetCompletionDate,
      notes
    });
    return response.data;
  },

  // Remove skill from learning path
  removeFromLearningPath: async (skillId) => {
    const response = await api.delete(`/users/learning-path/${skillId}`);
    return response.data;
  },

  // Update learning path priority
  updateLearningPathPriority: async (skillId, priority) => {
    const response = await api.put(`/users/learning-path/${skillId}/priority`, {
      priority
    });
    return response.data;
  },

  // Get user's dashboard data
  getDashboard: async () => {
    const response = await api.get('/users/dashboard');
    return response.data;
  },
};

export default skillsService;