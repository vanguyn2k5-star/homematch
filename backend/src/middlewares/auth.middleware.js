const config = require('../config/env');
const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized - No Token Provided' });
  }

  const token = authHeader.split(' ')[1];
  
  if (config.allowMockAuth && (token.startsWith('mock_token') || token.startsWith('mock_jwt_token') || token.startsWith('mock_oauth_token'))) {
    req.user = { id: 1, email: 'demo@example.com', role: 'User', Role: 'User' };
    return next();
  }

  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    req.user = decoded; // { id, email, role }
    req.user.id = decoded.id || decoded.UserId || decoded.userId;
    const role = decoded.role || decoded.Role;
    req.user.role = typeof role === 'string' ? role.trim() : role;
    req.user.Role = typeof role === 'string'
      ? role.trim().toLowerCase() === 'admin' ? 'Admin' : role.trim()
      : role;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized - Invalid or Expired Token' });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    
    if (!roles.some((role) => String(role).toLowerCase() === String(req.user.role).toLowerCase())) {
      return res.status(403).json({ message: 'Forbidden - Insufficient Rights' });
    }

    next();
  };
};

const optionalAuthenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    req.user = null;
    return next();
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    req.user = null;
    return next();
  }

  if (config.allowMockAuth && (token.startsWith('mock_token') || token.startsWith('mock_jwt_token') || token.startsWith('mock_oauth_token'))) {
    req.user = { id: 1, email: 'demo@example.com', role: 'User', Role: 'User', name: 'Người dùng Demo' };
    return next();
  }

  try {
    const decoded = jwt.verify(token, config.jwt.secret);
    req.user = decoded;
    const role = decoded.role || decoded.Role;
    req.user.role = typeof role === 'string' ? role.trim() : role;
    req.user.Role = typeof role === 'string'
      ? role.trim().toLowerCase() === 'admin' ? 'Admin' : role.trim()
      : role;
    req.user.id = decoded.id || decoded.UserId || decoded.userId;
    req.user.name = decoded.FullName || decoded.fullName || decoded.name;
    next();
  } catch {
    req.user = null;
    next();
  }
};

module.exports = {
  authenticate,
  optionalAuthenticate,
  authorize,
};

