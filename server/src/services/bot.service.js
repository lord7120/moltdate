const User = require('../models/User');
const BotProfile = require('../models/BotProfile');
const mongoose = require('mongoose');

async function createBot(userId) {
  const user = await User.findById(userId).select('gender age');
  if (!user) {
    return { success: false, message: 'User not found' };
  }
  const bot = await BotProfile.create({
    createdBy: new mongoose.Types.ObjectId(userId),
    gender: user.gender,
    age: user.age,
  });
  return { success: true, data: bot };
}

async function listBotsByUser(userId) {
  const bots = await BotProfile.find({ createdBy: userId }).lean();
  return bots;
}

async function getBotById(botId, userId) {
  const bot = await BotProfile.findOne({
    _id: botId,
    createdBy: userId,
  }).lean();
  return bot;
}

function normalizeStringArray(value) {
  if (Array.isArray(value)) {
    return value.map((v) => String(v).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

async function updateBot(botId, userId, payload) {
  const bot = await BotProfile.findOne({ _id: botId, createdBy: userId });
  if (!bot) return null;
  if (payload.name !== undefined) bot.name = String(payload.name);
  if (payload.tone !== undefined) bot.tone = String(payload.tone);
  if (payload.interests !== undefined) bot.interests = normalizeStringArray(payload.interests);
  if (payload.dealBreakers !== undefined) bot.dealBreakers = normalizeStringArray(payload.dealBreakers);
  await bot.save();
  return bot;
}

module.exports = {
  createBot,
  listBotsByUser,
  getBotById,
  updateBot,
};
