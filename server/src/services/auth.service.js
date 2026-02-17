const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

function toUserPayload(user) {
  return {
    id: user._id.toString(),
    email: user.email,
    gender: user.gender,
    age: user.age,
  };
}

async function register(email, password, gender, age) {
  const existing = await User.findOne({ email });
  if (existing) {
    return { success: false, message: 'Email already registered' };
  }
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hashed, gender, age });
  const token = jwt.sign({ userId: user._id.toString() }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  return {
    success: true,
    data: { user: toUserPayload(user), token },
  };
}

async function login(email, password) {
  const user = await User.findOne({ email });
  if (!user) {
    return { success: false, message: 'Invalid email or password' };
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return { success: false, message: 'Invalid email or password' };
  }
  const token = jwt.sign({ userId: user._id.toString() }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  return {
    success: true,
    data: { user: toUserPayload(user), token },
  };
}

module.exports = { register, login, toUserPayload };
