const mongoose = require('mongoose');

const attempt = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  attemptId: { type: String, required: true, maxlength: 100 },
  activityId: { type: String, required: true, maxlength: 100 },
  contentVersion: { type: Number, required: true, min: 1 },
  activityHash: { type: String, required: true, maxlength: 64 },
  mode: { type: String, required: true, enum: ['guided', 'independent', 'transfer', 'diagnostic'] },
  priorExposure: { type: String, required: true, enum: ['first-time', 'seen-before', 'unknown'] },
  help: { type: String, required: true, enum: ['none', 'hinted', 'solution-seen'], default: 'none' },
  answers: { type: mongoose.Schema.Types.Mixed, default: () => ({}) },
  revision: { type: Number, required: true, default: 0, min: 0 },
  status: { type: String, required: true, enum: ['started', 'completed'], default: 'started' },
  completedAt: { type: Date },
  completionHash: { type: String, maxlength: 64 },
  result: { type: mongoose.Schema.Types.Mixed },
}, { strict: 'throw', timestamps: true });

attempt.index({ user: 1, attemptId: 1 }, { unique: true });
attempt.index({ user: 1, activityId: 1, createdAt: -1 });
attempt.index({ user: 1, updatedAt: -1 });

module.exports = mongoose.model('DsaThinkingAttempt', attempt);
