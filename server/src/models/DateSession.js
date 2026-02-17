const mongoose = require('mongoose');

const dateSessionSchema = new mongoose.Schema(
  {
    botId1: { type: mongoose.Schema.Types.ObjectId, ref: 'BotProfile', required: true },
    botId2: { type: mongoose.Schema.Types.ObjectId, ref: 'BotProfile', required: true },
    transcript: {
      type: [{ role: String, content: String }],
      default: [],
    },
    compatibilityScore: { type: Number, default: null },
    status: {
      type: String,
      enum: ['in_progress', 'completed'],
      default: 'in_progress',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Date', dateSessionSchema, 'dates');
