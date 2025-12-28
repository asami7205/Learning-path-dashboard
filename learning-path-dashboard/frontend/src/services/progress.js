import api from './api';

const progressService = {
  // Get all user progress
  getAllProgress: async () => {
    const response = await api.get('/progress');
    return response.data;
  },

  // Get progress statistics
  getProgressStats: async () => {
    const response = await api.get('/progress/stats');
    return response.data;
  },

  // Get progress by category
  getProgressByCategory: async () => {
    const response = await api.get('/progress/by-category');
    return response.data;
  },

  // Get specific skill progress
  getSkillProgress: async (skillId) => {
    const response = await api.get(`/progress/skill/${skillId}`);
    return response.data;
  },

  // Update skill progress
  updateProgress: async (skillId, data) => {
    const response = await api.put(`/progress/skill/${skillId}`, data);
    return response.data;
  },
};

export default progressService;