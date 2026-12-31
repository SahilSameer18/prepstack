const mongoose = require('mongoose');
const User = require('../auth/auth.model');
const AppError = require('../../shared/http/AppError');
const { Evidence } = require('./evidence.model');
const { getCatalog, resolveActivity, skillsForActivity, referenceKey, contentVersion } = require('./learningCatalog');
const { parseObservation, parseProducerContext, parseOwnerId, parseEvidenceQuery } = require('./learning.validators');

function evidencePayload(producer, observation) {
  const { activity: ref, supersedesId, ...input } = observation;
  const activity = resolveActivity(ref);
  if (!activity || !skillsForActivity(activity).some(skill => skill.id === input.skillId)) {
    throw new AppError(422, 'The activity is not mapped to this skill.');
  }
  const legacy = producer.source === 'planner-legacy';
  if (input.activityVersion !== (legacy ? 'legacy-unknown' : activity.version)) {
    throw new AppError(409, 'The activity version does not match.');
  }
  if (legacy && input.method !== 'self-reported') {
    throw new AppError(422, 'Legacy planner reports are self-reported evidence.');
  }
  return {
    schemaVersion: 1, source: producer.source, ...input,
    activityId: referenceKey(activity),
    ...(supersedesId ? { supersedesId: supersedesId.toLowerCase() } : {}),
  };
}

async function checkCorrection(user, payload, session) {
  const original = await Evidence.findOne({ _id: payload.supersedesId, user }).session(session);
  if (!original) throw new AppError(404, 'The evidence being corrected was not found.');
  const scope = ['source', 'attemptId', 'activityId', 'activityVersion', 'skillId', 'dimension', 'criterionId', 'rubricVersion'];
  if (scope.some(field => original[field] !== payload[field])) {
    throw new AppError(409, 'A correction must belong to the same attempt and criterion.');
  }
  if (await Evidence.exists({ user, supersedesId: payload.supersedesId }).session(session)) {
    throw new AppError(409, 'This evidence has already been corrected.');
  }
}

async function appendObservation(user, payload, session) {
  // A write to the owner makes a concurrent account deletion conflict/retry.
  // Reading user existence alone would allow an insert after deletion finished.
  const owner = await User.updateOne({ _id: user }, { $inc: { evidenceWriteVersion: 1 } }, { session });
  if (!owner.matchedCount) throw new AppError(404, 'Evidence owner no longer exists.');
  const payloadHash = contentVersion(payload);
  const previous = await Evidence.findOne({ user, source: payload.source, sourceEventId: payload.sourceEventId }).session(session);
  if (previous) {
    if (previous.payloadHash !== payloadHash) throw new AppError(409, 'This evidence event already has different data.');
    return previous;
  }
  if (payload.supersedesId) {
    await checkCorrection(user, payload, session);
  } else {
    const criterion = { user, supersedesId: null };
    for (const field of ['source', 'attemptId', 'activityId', 'skillId', 'dimension', 'criterionId']) criterion[field] = payload[field];
    if (await Evidence.exists(criterion).session(session)) {
      throw new AppError(409, 'This attempt already has evidence for that criterion; submit a correction.');
    }
  }
  const [created] = await Evidence.create([{ ...payload, user, payloadHash }], { session });
  return created;
}

// Internal producers supply authenticated ownership and their evaluation method.
// There is deliberately no generic HTTP write endpoint accepting a claimed test result.
async function recordEvidence(context, observation, options = {}) {
  const producer = parseProducerContext(context);
  const payload = evidencePayload(producer, parseObservation(observation));
  const user = new mongoose.Types.ObjectId(producer.userId);
  if (process.env.LEARNING_EVIDENCE_WRITES === 'off') throw new AppError(503, 'Learning evidence recording is disabled.');
  await Evidence.init();
  // Trusted module producers can finalize their owned attempt and observations
  // in one transaction. This option is internal and never accepted over HTTP.
  if (options.session) {
    if (!options.session.inTransaction()) throw new AppError(503, 'Evidence needs an active transaction.');
    return appendObservation(user, payload, options.session);
  }
  const topology = await mongoose.connection.db.admin().command({ hello: 1 });
  if (!topology.setName && topology.msg !== 'isdbgrid') {
    throw new AppError(503, 'Learning evidence recording requires a MongoDB replica set.');
  }
  const session = await mongoose.startSession();
  try {
    return await session.withTransaction(() => appendObservation(user, payload, session));
  } finally {
    await session.endSession();
  }
}

async function currentEvidence(userId, query = {}) {
  const user = new mongoose.Types.ObjectId(parseOwnerId(userId));
  const { skillId, limit } = parseEvidenceQuery(query);
  if (skillId !== undefined && !getCatalog().skills.has(skillId)) throw new AppError(422, 'Unknown skill.');
  const records = await Evidence.aggregate([
    { $match: { user, ...(skillId ? { skillId } : {}) } },
    { $lookup: { from: Evidence.collection.name, let: { id: '$_id', owner: '$user' }, pipeline: [
      { $match: { $expr: { $and: [{ $eq: ['$supersedesId', '$$id'] }, { $eq: ['$user', '$$owner'] }] } } },
      { $limit: 1 },
    ], as: 'corrections' } },
    { $match: { 'corrections.0': { $exists: false } } },
    { $sort: { occurredAt: -1, _id: -1 } }, { $limit: limit },
    { $project: { corrections: 0, payloadHash: 0, __v: 0 } },
  ]);
  return records.map(({ user: owner, ...record }) => ({ ...record, ownerId: String(owner) }));
}

module.exports = { recordEvidence, currentEvidence };
