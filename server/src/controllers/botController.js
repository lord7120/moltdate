const botService = require('../services/bot.service');

async function create(req, res) {
  try {
    const result = await botService.createBot(req.user.id);
    if (!result.success) {
      return res.status(400).json({ success: false, message: result.message });
    }
    return res.status(201).json({ success: true, data: result.data });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message || 'Failed to create bot' });
  }
}

async function list(req, res) {
  try {
    const bots = await botService.listBotsByUser(req.user.id);
    return res.status(200).json({ success: true, data: bots });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message || 'Failed to list bots' });
  }
}

async function getOne(req, res) {
  try {
    const bot = await botService.getBotById(req.params.id, req.user.id);
    if (!bot) {
      return res.status(404).json({ success: false, message: 'Bot not found' });
    }
    return res.status(200).json({ success: true, data: bot });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message || 'Failed to get bot' });
  }
}

async function update(req, res) {
  try {
    const { name, interests, tone, dealBreakers } = req.body;
    const payload = {};
    if (name !== undefined) payload.name = name;
    if (tone !== undefined) payload.tone = tone;
    if (interests !== undefined) payload.interests = interests;
    if (dealBreakers !== undefined) payload.dealBreakers = dealBreakers;
    const bot = await botService.updateBot(req.params.id, req.user.id, payload);
    if (!bot) {
      return res.status(404).json({ success: false, message: 'Bot not found' });
    }
    return res.status(200).json({ success: true, data: bot });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message || 'Failed to update bot' });
  }
}

module.exports = { create, list, getOne, update };
