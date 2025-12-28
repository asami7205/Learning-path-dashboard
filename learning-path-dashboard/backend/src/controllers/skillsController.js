const pool = require('../config/database');

class SkillsController {
  // Get all skills with optional filtering
  async getAllSkills(req, res) {
    try {
      const { category, difficulty, search, limit = 20, offset = 0 } = req.query;
      
      let query = `
        SELECT s.*, 
               COUNT(lp.user_id) as enrollment_count,
               AVG(p.progress_percentage) as avg_progress
        FROM skills s
        LEFT JOIN learning_paths lp ON s.id = lp.skill_id
        LEFT JOIN progress p ON s.id = p.skill_id
        WHERE 1=1
      `;
      
      const params = [];
      let paramIndex = 1;

      // Add filters
      if (category) {
        query += ` AND s.category = $${paramIndex}`;
        params.push(category);
        paramIndex++;
      }

      if (difficulty) {
        query += ` AND s.difficulty_level = $${paramIndex}`;
        params.push(difficulty);
        paramIndex++;
      }

      if (search) {
        query += ` AND (s.name ILIKE $${paramIndex} OR s.description ILIKE $${paramIndex} OR $${paramIndex} = ANY(s.tags))`;
        params.push(`%${search}%`);
        paramIndex++;
      }

      // Group by and order
      query += `
        GROUP BY s.id
        ORDER BY s.category, s.name
        LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
      `;
      
      params.push(parseInt(limit), parseInt(offset));

      const result = await pool.query(query, params);

      // Get total count for pagination
      let countQuery = 'SELECT COUNT(*) FROM skills WHERE 1=1';
      const countParams = [];
      let countParamIndex = 1;

      if (category) {
        countQuery += ` AND category = $${countParamIndex}`;
        countParams.push(category);
        countParamIndex++;
      }

      if (difficulty) {
        countQuery += ` AND difficulty_level = $${countParamIndex}`;
        countParams.push(difficulty);
        countParamIndex++;
      }

      if (search) {
        countQuery += ` AND (name ILIKE $${countParamIndex} OR description ILIKE $${countParamIndex} OR $${countParamIndex} = ANY(tags))`;
        countParams.push(`%${search}%`);
      }

      const countResult = await pool.query(countQuery, countParams);
      const total = parseInt(countResult.rows[0].count);

      res.json({
        skills: result.rows,
        pagination: {
          total,
          limit: parseInt(limit),
          offset: parseInt(offset),
          hasMore: offset + limit < total
        }
      });

    } catch (error) {
      console.error('Get skills error:', error);
      res.status(500).json({ 
        message: 'Server error fetching skills' 
      });
    }
  }

  // Get skill by ID
  async getSkillById(req, res) {
    try {
      const { id } = req.params;
      
      const result = await pool.query(
        `SELECT s.*, 
                COUNT(lp.user_id) as enrollment_count,
                AVG(p.progress_percentage) as avg_progress
         FROM skills s
         LEFT JOIN learning_paths lp ON s.id = lp.skill_id
         LEFT JOIN progress p ON s.id = p.skill_id
         WHERE s.id = $1
         GROUP BY s.id`,
        [id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ 
          message: 'Skill not found' 
        });
      }

      res.json(result.rows[0]);

    } catch (error) {
      console.error('Get skill error:', error);
      res.status(500).json({ 
        message: 'Server error fetching skill' 
      });
    }
  }

  // Get skill categories
  async getCategories(req, res) {
    try {
      const result = await pool.query(
        `SELECT category, COUNT(*) as skill_count
         FROM skills
         GROUP BY category
         ORDER BY skill_count DESC`
      );

      res.json(result.rows);

    } catch (error) {
      console.error('Get categories error:', error);
      res.status(500).json({ 
        message: 'Server error fetching categories' 
      });
    }
  }

  // Get popular skills
  async getPopularSkills(req, res) {
    try {
      const { limit = 10 } = req.query;
      
      const result = await pool.query(
        `SELECT s.*, COUNT(lp.user_id) as enrollment_count
         FROM skills s
         LEFT JOIN learning_paths lp ON s.id = lp.skill_id
         GROUP BY s.id
         ORDER BY enrollment_count DESC
         LIMIT $1`,
        [limit]
      );

      res.json(result.rows);

    } catch (error) {
      console.error('Get popular skills error:', error);
      res.status(500).json({ 
        message: 'Server error fetching popular skills' 
      });
    }
  }

  // Create new skill (admin only)
  async createSkill(req, res) {
    try {
      const { name, category, description, difficulty_level, estimated_hours, prerequisites, tags, icon_url } = req.body;
      
      const result = await pool.query(
        `INSERT INTO skills (name, category, description, difficulty_level, estimated_hours, prerequisites, tags, icon_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING *`,
        [name, category, description, difficulty_level, estimated_hours, prerequisites || [], tags || [], icon_url]
      );

      res.status(201).json(result.rows[0]);

    } catch (error) {
      console.error('Create skill error:', error);
      res.status(500).json({ 
        message: 'Server error creating skill' 
      });
    }
  }
}

module.exports = new SkillsController();