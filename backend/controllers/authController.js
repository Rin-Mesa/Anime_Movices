const User = require('../models/User');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  res.status(200).json({ success: true, message: 'Register placeholder' });
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  res.status(200).json({ success: true, message: 'Login placeholder' });
};
