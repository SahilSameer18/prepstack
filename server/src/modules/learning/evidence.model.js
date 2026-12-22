const mongoose = require('mongoose');

const values = require('./learning.constants');
const bounded = max => ({ type: String, required: true, maxlength: max });
const schema = new mongoose.Schema({
  schemaVersion: { type: Number, required: true, enum: [1] },
  // Follow the existing ownership convention so deleteAccount discovers this collection.
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  source: { type: String, required: true, enum: values.source },
  sourceEventId: bounded(200),
  attemptId: bounded(200),
  activityId: bounded(650),
  activityVersion: bounded(80),
  skillId: bounded(120),
  dimension: { type: String, required: true, enum: values.dimension },
  criterionId: bounded(120),
  rubricVersion: bounded(80),
  method: { type: String, required: true, enum: values.method },
  assistance: { type: String, required: true, enum: values.assistance },
  outcome: { type: String, required: true, enum: values.outcome },
  occurredAt: { type: Date, required: true },
  recordedAt: { type: Date, required: true, default: Date.now },
  supersedesId: { type: mongoose.Schema.Types.ObjectId, ref: 'LearningEvidence' },
  payloadHash: bounded(64),
}, { strict: 'throw' });

schema.index({ user: 1, source: 1, sourceEventId: 1 }, { unique: true });
schema.index(
  { user: 1, source: 1, attemptId: 1, activityId: 1, skillId: 1, dimension: 1, criterionId: 1 },
  { unique: true, partialFilterExpression: { supersedesId: null }, name: 'one_root_per_attempt_criterion' },
);
schema.index({ user: 1, skillId: 1, occurredAt: -1 });
// One correction can follow an observation. Correct the correction to extend the chain.
schema.index({ supersedesId: 1 }, { unique: true, partialFilterExpression: { supersedesId: { $type: 'objectId' } } });

module.exports = { Evidence: mongoose.model('LearningEvidence', schema) };
