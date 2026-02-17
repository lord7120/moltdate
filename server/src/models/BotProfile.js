const mongoose = require('mongoose');

const botProfileSchema = new mongoose.Schema(
  {
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    gender: { type: String, required: true },
    age: { type: Number, required: true },
    name: { type: String, default: '' },
    interests: { type: [String], default: [] },
    tone: { type: String, default: '' },
    dealBreakers: { type: [String], default: [] },
  },
  { timestamps: true }
);

botProfileSchema.index({ createdBy: 1 });

module.exports = mongoose.model('BotProfile', botProfileSchema);
