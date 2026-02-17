const authService = require('../services/auth.service');
const User = require('../models/User');

async function register(req, res) {
  try {
    const { email, password, gender, age } = req.body;
    if (!email || !password || gender === undefined || age === undefined) {
      return res.status(400).json({ success: false, message: 'Email, password, gender and age are required' });
    }
    const result = await authService.register(email, password, String(gender), Number(age));
    if (!result.success) {
      return res.status(400).json({ success: false, message: result.message });
    }
    return res.status(201).json({ success: true, data: result.data });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message || 'Registration failed' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }
    const result = await authService.login(email, password);
    if (!result.success) {
      return res.status(401).json({ success: false, message: result.message });
    }
    return res.status(200).json({ success: true, data: result.data });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message || 'Login failed' });
  }
}

async function getMe(req, res) {
  try {
    const user = await User.findById(req.user.id).select('-password -__v');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    return res.status(200).json({
      success: true,
      data: { id: user._id, email: user.email, gender: user.gender, age: user.age },
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message || 'Failed to get user' });
  }
}

module.exports = { register, login, getMe };
