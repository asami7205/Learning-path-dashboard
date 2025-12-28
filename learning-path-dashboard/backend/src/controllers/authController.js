const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');

class AuthController {
  // Simple demo login - no registration for hackathon
  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ 
          message: 'Email and password are required' 
        });
      }

      // Find user by email
      const result = await pool.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
      );

      if (result.rows.length === 0) {
        return res.status(401).json({ 
          message: 'Invalid credentials' 
        });
      }

      const user = result.rows[0];

      // For demo purposes, all passwords with 'demo123' will work
      // In production, use proper bcrypt comparison
      const isValidPassword = password === 'demo123' || 
        await bcrypt.compare(password, user.password);

      if (!isValidPassword) {
        return res.status(401).json({ 
          message: 'Invalid credentials' 
        });
      }

      // Generate JWT token
      const token = jwt.sign(
        { 
          userId: user.id, 
          email: user.email, 
          role: user.role 
        },
        process.env.JWT_SECRET || 'your-super-secret-jwt-key',
        { expiresIn: '24h' }
      );

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;

      res.json({
        message: 'Login successful',
        token,
        user: userWithoutPassword
      });

    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ 
        message: 'Server error during login' 
      });
    }
  }

  // Get current user profile
  async getProfile(req, res) {
    try {
      const userId = req.user.userId;
      
      const result = await pool.query(
        'SELECT id, name, email, role, avatar_url, created_at FROM users WHERE id = $1',
        [userId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ 
          message: 'User not found' 
        });
      }

      res.json(result.rows[0]);

    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ 
        message: 'Server error fetching profile' 
      });
    }
  }

  // Simple token verification
  async verifyToken(req, res) {
    try {
      const { token } = req.body;
      
      if (!token) {
        return res.status(400).json({ 
          message: 'Token is required' 
        });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-super-secret-jwt-key');
      
      res.json({
        valid: true,
        user: decoded
      });

    } catch (error) {
      res.status(401).json({
        valid: false,
        message: 'Invalid token'
      });
    }
  }
}

module.exports = new AuthController();