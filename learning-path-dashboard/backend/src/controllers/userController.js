const pool = require('../config/database');

class UserController {
  // Get user dashboard data
  async getDashboard(req, res) {
    try {
      const userId = req.user.userId;
      
      // Get user info
      const userResult = await pool.query(
        'SELECT id, name, email, role, avatar_url, created_at FROM users WHERE id = $1',
        [userId]
      );

      if (userResult.rows.length === 0) {
        return res.status(404).json({ 
          message: 'User not found' 
        });
      }

      const user = userResult.rows[0];

      // Get learning path with progress
      const learningPathResult = await pool.query(
        `SELECT lp.*, s.name, s.category, s.difficulty_level, s.estimated_hours, s.icon_url,
                COALESCE(p.progress_percentage, 0) as progress_percentage,
                COALESCE(p.time_spent_hours, 0) as time_spent_hours
         FROM learning_paths lp
         JOIN skills s ON lp.skill_id = s.id
         LEFT JOIN progress p ON lp.user_id = p.user_id AND lp.skill_id = p.skill_id
         WHERE lp.user_id = $1
         ORDER BY lp.priority ASC, lp.enrolled_at DESC`,
        [userId]
      );

      // Get progress statistics
      const statsResult = await pool.query(
        `SELECT 
           COUNT(*) as total_skills,
           COUNT(CASE WHEN progress_percentage = 100 THEN 1 END) as completed_skills,
           COUNT(CASE WHEN progress_percentage > 0 AND progress_percentage < 100 THEN 1 END) as in_progress_skills,
           COUNT(CASE WHEN progress_percentage = 0 THEN 1 END) as not_started_skills,
           AVG(progress_percentage) as avg_progress,
           SUM(time_spent_hours) as total_hours_spent
         FROM progress
         WHERE user_id = $1`,
        [userId]
      );

      // Get recent activity
      const recentActivityResult = await pool.query(
        `SELECT p.updated_at, p.progress_percentage, s.name, s.category
         FROM progress p
         JOIN skills s ON p.skill_id = s.id
         WHERE p.user_id = $1 AND p.updated_at > NOW() - INTERVAL '30 days'
         ORDER BY p.updated_at DESC
         LIMIT 10`,
        [userId]
      );

      res.json({
        user,
        learningPath: learningPathResult.rows,
        statistics: statsResult.rows[0] || {
          total_skills: 0,
          completed_skills: 0,
          in_progress_skills: 0,
          not_started_skills: 0,
          avg_progress: 0,
          total_hours_spent: 0
        },
        recentActivity: recentActivityResult.rows
      });

    } catch (error) {
      console.error('Get dashboard error:', error);
      res.status(500).json({ 
        message: 'Server error fetching dashboard' 
      });
    }
  }

  // Get user's learning path
  async getLearningPath(req, res) {
    try {
      const userId = req.user.userId;
      
      const result = await pool.query(
        `SELECT lp.*, s.name, s.category, s.difficulty_level, s.estimated_hours, s.icon_url,
                COALESCE(p.progress_percentage, 0) as progress_percentage,
                COALESCE(p.time_spent_hours, 0) as time_spent_hours,
                CASE 
                  WHEN p.progress_percentage = 100 THEN 'completed'
                  WHEN p.progress_percentage > 0 THEN 'in_progress'
                  ELSE lp.status
                END as current_status
         FROM learning_paths lp
         JOIN skills s ON lp.skill_id = s.id
         LEFT JOIN progress p ON lp.user_id = p.user_id AND lp.skill_id = p.skill_id
         WHERE lp.user_id = $1
         ORDER BY lp.priority ASC, lp.enrolled_at DESC`,
        [userId]
      );

      res.json(result.rows);

    } catch (error) {
      console.error('Get learning path error:', error);
      res.status(500).json({ 
        message: 'Server error fetching learning path' 
      });
    }
  }

  // Add skill to learning path
  async addToLearningPath(req, res) {
    try {
      const userId = req.user.userId;
      const { skillId, priority = 1, targetCompletionDate, notes } = req.body;

      if (!skillId) {
        return res.status(400).json({ 
          message: 'Skill ID is required' 
        });
      }

      // Check if skill exists
      const skillResult = await pool.query(
        'SELECT id FROM skills WHERE id = $1',
        [skillId]
      );

      if (skillResult.rows.length === 0) {
        return res.status(404).json({ 
          message: 'Skill not found' 
        });
      }

      // Check if already in learning path
      const existingResult = await pool.query(
        'SELECT id FROM learning_paths WHERE user_id = $1 AND skill_id = $2',
        [userId, skillId]
      );

      if (existingResult.rows.length > 0) {
        return res.status(400).json({ 
          message: 'Skill already in learning path' 
        });
      }

      // Add to learning path
      const result = await pool.query(
        `INSERT INTO learning_paths (user_id, skill_id, priority, target_completion_date, notes)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [userId, skillId, priority, targetCompletionDate, notes]
      );

      // Initialize progress entry
      await pool.query(
        `INSERT INTO progress (user_id, skill_id, progress_percentage, time_spent_hours, last_activity)
         VALUES ($1, $2, 0, 0, CURRENT_DATE)
         ON CONFLICT (user_id, skill_id) DO NOTHING`,
        [userId, skillId]
      );

      res.status(201).json(result.rows[0]);

    } catch (error) {
      console.error('Add to learning path error:', error);
      res.status(500).json({ 
        message: 'Server error adding to learning path' 
      });
    }
  }

  // Remove skill from learning path
  async removeFromLearningPath(req, res) {
    try {
      const userId = req.user.userId;
      const { skillId } = req.params;

      const result = await pool.query(
        'DELETE FROM learning_paths WHERE user_id = $1 AND skill_id = $2 RETURNING *',
        [userId, skillId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ 
          message: 'Skill not found in learning path' 
        });
      }

      res.json({ 
        message: 'Skill removed from learning path' 
      });

    } catch (error) {
      console.error('Remove from learning path error:', error);
      res.status(500).json({ 
        message: 'Server error removing from learning path' 
      });
    }
  }

  // Update learning path priority
  async updateLearningPathPriority(req, res) {
    try {
      const userId = req.user.userId;
      const { skillId } = req.params;
      const { priority } = req.body;

      if (!priority || priority < 1) {
        return res.status(400).json({ 
          message: 'Valid priority is required' 
        });
      }

      const result = await pool.query(
        'UPDATE learning_paths SET priority = $1, updated_at = CURRENT_TIMESTAMP WHERE user_id = $2 AND skill_id = $3 RETURNING *',
        [priority, userId, skillId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ 
          message: 'Skill not found in learning path' 
        });
      }

      res.json(result.rows[0]);

    } catch (error) {
      console.error('Update priority error:', error);
      res.status(500).json({ 
        message: 'Server error updating priority' 
      });
    }
  }
}

module.exports = new UserController();