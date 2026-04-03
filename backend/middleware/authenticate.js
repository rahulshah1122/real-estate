const jwt = require('jsonwebtoken');
const { users } = require('../db/database');

const SECRET_KEY = 'your_jwt_secret_key_change_this_in_production';

const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ 
        success: false,
        message: 'Authorization header is missing.' 
      });
    }

    // Extract token from "Bearer <token>"
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ 
        success: false,
        message: 'No token provided. Please include "Bearer <token>" in the Authorization header.' 
      });
    }

    try {
      // Verify and decode token
      const decoded = jwt.verify(token, SECRET_KEY);

      // Find user
      const user = users.find(user => user.id === decoded.id);

      if (!user) {
        return res.status(401).json({ 
          success: false,
          message: 'User not found. Token may be invalid.' 
        });
      }

      // Attach user to request object
      req.user = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      };

      next();
    } catch (jwtError) {
      if (jwtError.name === 'TokenExpiredError') {
        return res.status(401).json({ 
          success: false,
          message: 'Token has expired. Please log in again.' 
        });
      }
      
      return res.status(401).json({ 
        success: false,
        message: 'Invalid token. Please log in again.' 
      });
    }
  } catch (error) {
    console.error('Authentication error:', error);
    res.status(500).json({ 
      success: false,
      message: 'An error occurred during authentication.' 
    });
  }
};

module.exports = authenticate;