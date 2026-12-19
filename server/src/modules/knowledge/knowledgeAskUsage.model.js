// Tracks successful Ask PrepStack LLM answers per user for rolling 24-hour quota enforcement.
// Rule 8: NEVER stores question text — only user ref and timestamp (auto-expired after 2 days).
const mongoose = require('mongoose');

const knowledgeAskUsageSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

knowledgeAskUsageSchema.index({ user: 1, createdAt: -1 });
knowledgeAskUsageSchema.index({ createdAt: 1 }, { expireAfterSeconds: 2 * 24 * 60 * 60 });

const KnowledgeAskUsage = mongoose.model('KnowledgeAskUsage', knowledgeAskUsageSchema);

module.exports = KnowledgeAskUsage;
