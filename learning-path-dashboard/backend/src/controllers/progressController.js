const pool = require('../config/database');

class ProgressController {
  // Get user's progress for all skills
  async getUserProgress(req, res) {
    try {
      const userId = req.user.userId;
      
      const result = await pool.query(
        `SELECT p.*, s.name, s.category, s.difficulty_level, s.estimated_hours, s.icon_url
         FROM progress p
         JOIN skills s ON p.skill_id = s.id
         WHERE p.user_id = $1
         ORDER BY p.updated_at DESC`,
        [userId]
      );

      res.json(result.rows);

    } catch (error) {
      console.error('Get user progress error:', error);
      res.status(500).json({ 
        message: 'Server error fetching progress' 
      });
    }
  }

  // Get progress for specific skill
  async getSkillProgress(req, res) {
    try {
      const userId = req.user.userId;
      const { skillId } = req.params;
      
      const result = await pool.query(
        `SELECT p.*, s.name, s.category, s.difficulty_level, s.estimated_hours, s.icon_url
         FROM progress p
         JOIN skills s ON p.skill_id = s.id
         WHERE p.user_id = $1 AND p.skill_id = $2`,
        [userId, skillId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ 
          message: 'Progress not found for this skill' 
        });
      }

      res.json(result.rows[0]);

    } catch (error) {
      console.error('Get skill progress error:', error);
      res.status(500).json({ 
        message: 'Server error fetching skill progress' 
      });
    }
  }

  // Update progress for a skill
  async updateProgress(req, res) {
    try {
      const userId = req.user.userId;
      const { skillId } = req.params;
      const { progress_percentage, time_spent_hours, notes, milestones } = req.body;
      
      // Validate progress percentage
      if (progress_percentage !== undefined && (progress_percentage < 0 || progress_percentage > 100)) {
        return res.status(400).json({ 
          message: 'Progress percentage must be between 0 and 100' 
        });
      }

      // Check if progress exists
      const existingProgress = await pool.query(
        'SELECT * FROM progress WHERE user_id = $1 AND skill_id = $2',
        [userId, skillId]
      );

      let result;
      const now = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format

      if (existingProgress.rows.length > 0) {
        // Update existing progress
        const updates = [];
        const values = [];
        let paramIndex = 1;

        if (progress_percentage !== undefined) {
          updates.push(`progress_percentage = $${paramIndex}`);
          values.push(progress_percentage);
          paramIndex++;
        }

        if (time_spent_hours !== undefined) {
          updates.push(`time_spent_hours = $${paramIndex}`);
          values.push(time_spent_hours);
          paramIndex++;
        }

        if (notes !== undefined) {
          updates.push(`notes = $${paramIndex}`);
          values.push(notes);
          paramIndex++;
        }

        if (milestones !== undefined) {
          updates.push(`milestones = $${paramIndex}`);
          values.push(JSON.stringify(milestones));
          paramIndex++;
        }

        updates.push(`last_activity = $${paramIndex}`);
        values.push(now);
        paramIndex++;

        updates.push(`updated_at = CURRENT_TIMESTAMP`);

        values.push(userId, skillId);

        result = await pool.query(
          `UPDATE progress SET ${updates.join(', ')} 
           WHERE user_id = $${paramIndex} AND skill_id = $${paramIndex + 1}
           RETURNING *`,
          values
        );
      } else {
        // Create new progress entry
        result = await pool.query(
          `INSERT INTO progress (user_id, skill_id, progress_percentage, time_spent_hours, last_activity, notes, milestones)
           VALUES ($1, $2, $3, $4, $5, $6, $7)
           RETURNING *`,
          [
            userId, 
            skillId, 
            progress_percentage || 0, 
            time_spent_hours || 0, 
            now, 
            notes || '', 
            JSON.stringify(milestones || [])
          ]
        );
      }

      // Update learning path status if progress is 100%
      if (progress_percentage === 100) {
        await pool.query(
          `UPDATE learning_paths 
           SET status = 'completed', completed_at = CURRENT_TIMESTAMP
           WHERE user_id = $1 AND skill_id = $2`,
          [userId, skillId]
        );
      } else if (progress_percentage > 0 && existingProgress.rows.length === 0) {
        // Update learning path status to in_progress if first progress update
        await pool.query(
          `UPDATE learning_paths 
           SET status = 'in_progress', started_at = CURRENT_TIMESTAMP
           WHERE user_id = $1 AND skill_id = $2`,
          [userId, skillId]
        );
      }

      res.json(result.rows[0]);

    } catch (error) {
      console.error('Update progress error:', error);
      res.status(500).json({ 
        message: 'Server error updating progress' 
      });
    }
  }

  // Get progress statistics for dashboard
  async getProgressStats(req, res) {
    try {
      const userId = req.user.userId;
      
      const result = await pool.query(
        `SELECT 
           COUNT(*) as total_skills,
           COUNT(CASE WHEN progress_percentage = 100 THEN 1 END) as completed_skills,
           COUNT(CASE WHEN progress_percentage > 0 AND progress_percentage < 100 THEN 1 END) as in_progress_skills,
           COUNT(CASE WHEN progress_percentage = 0 THEN 1 END) as not_started_skills,
           AVG(progress_percentage) as avg_progress,
           SUM(time_spent_hours) as total_hours_spent,
           MAX(updated_at) as last_activity
         FROM progress
         WHERE user_id = $1`,
        [userId]
      );

      res.json(result.rows[0]);

    } catch (error) {
      console.error('Get progress stats error:', error);
      res.status(500).json({ 
        message: 'Server error fetching progress statistics' 
      });
    }
  }

  // Get progress by category
  async getProgressByCategory(req, res) {
    try {
      const userId = req.user.userId;
      
      const result = await pool.query(
        `SELECT 
           s.category,
           COUNT(*) as skill_count,
           AVG(p.progress_percentage) as avg_progress,
           COUNT(CASE WHEN p.progress_percentage = 100 THEN 1 END) as completed_count
         FROM progress p
         JOIN skills s ON p.skill_id = s.id
         WHERE p.user_id = $1
         GROUP BY s.category
         ORDER BY avg_progress DESC`,
        [userId]
      );

      res.json(result.rows);

    } catch (error) {
      console.error('Get progress by category error:', error);
      res.status(500).json({ 
        message: 'Server error fetching progress by category' 
      });
    }
  }
}

module.exports = new ProgressController();