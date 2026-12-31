const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (account) =>
  jwt.sign(
    { id: account._id.toString(), role: account.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

const validatePassword = (password) =>
  password.length >= 8 &&
  /[A-Z]/.test(password) &&
  /[a-z]/.test(password) &&
  /\d/.test(password) &&
  /[^A-Za-z0-9]/.test(password);

const register = async (req, res, next) => {
  try {
    const { fullName, username, email, password, confirmPassword } = req.body;
    if (!fullName || !username || !email || !password || !confirmPassword) {
      res.status(400);
      throw new Error('All registration fields are required');
    }
    if (!validatePassword(password)) {
      res.status(400);
      throw new Error('Password must be at least 8 characters and include uppercase, lowercase, number, and special character');
    }
    if (password !== confirmPassword) {
      res.status(400);
      throw new Error('Passwords do not match');
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim().toLowerCase();
    const existing = await User.findOne({ $or: [{ email: normalizedEmail }, { username: normalizedUsername }] });
    if (existing) {
      res.status(409);
      throw new Error(existing.email === normalizedEmail ? 'Email is already registered' : 'Username is already taken');
    }

    const user = await User.create({
      fullName: fullName.trim(),
      username: normalizedUsername,
      email: normalizedEmail,
      password,
      role: 'user',
    });
    res.status(201).json({
      token: signToken(user),
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400);
      throw new Error('Email and password are required');
    }
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password');
    }
    res.json({
      token: signToken(user),
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

const me = (req, res) => {
  res.json({
    id: req.user._id,
    fullName: req.user.fullName,
    username: req.user.username,
    email: req.user.email,
    role: req.auth.role,
  });
};

module.exports = { register, login, me };
