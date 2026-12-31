const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Admin = require('../models/Admin');

const protect = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401);
    return next(new Error('Authentication required'));
  }

  try {
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role === 'admin') {
      req.user = await Admin.findById(decoded.id).select('-password');
    } else {
      req.user = await User.findById(decoded.id).select('-password');
    }
    if (!req.user) {
      res.status(401);
      return next(new Error('Account not found'));
    }
    req.auth = { id: req.user._id.toString(), role: decoded.role };
    next();
  } catch (error) {
    res.status(401);
    next(new Error('Invalid or expired token'));
  }
};

const requireRole = (...roles) => (req, res, next) => {
  if (!req.auth || !roles.includes(req.auth.role)) {
    res.status(403);
    return next(new Error('You are not authorized to access this resource'));
  }
  next();
};

module.exports = { protect, requireRole };
