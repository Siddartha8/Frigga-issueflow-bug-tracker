const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400);
      throw new Error('Admin email and password are required');
    }
    const admin = await Admin.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!admin || !(await admin.comparePassword(password))) {
      res.status(401);
      throw new Error('Invalid admin credentials');
    }
    const token = jwt.sign(
      { id: admin._id.toString(), role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
    res.json({
      token,
      admin: {
        id: admin._id,
        fullName: admin.fullName,
        email: admin.email,
        role: 'admin',
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { adminLogin };
