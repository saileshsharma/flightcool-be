const jwt = require('jsonwebtoken');
const { isTokenBlacklisted } = require('../data/users');

const JWT_SECRET = process.env.JWT_SECRET || 'flightcool-secret-key';

const authMiddleware = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ 
        error: 'Access denied',
        message: 'No authorization header provided'
      });
    }

    // Check Bearer format
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        error: 'Access denied',
        message: 'Invalid authorization format. Use: Bearer <token>'
      });
    }

    const token = authHeader.split(' ')[1];

    // Check if token is blacklisted (logged out)
    if (isTokenBlacklisted(token)) {
      return res.status(401).json({ 
        error: 'Access denied',
        message: 'Token has been invalidated'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    req.token = token;
    
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        error: 'Access denied',
        message: 'Token has expired'
      });
    }
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        error: 'Access denied',
        message: 'Invalid token'
      });
    }
    return res.status(500).json({ 
      error: 'Internal server error',
      message: 'Error verifying token'
    });
  }
};

module.exports = { authMiddleware, JWT_SECRET };
