const mongoose = require('mongoose');
const Attempt = require('./thinking.model');
const User = require('../auth/auth.model');
const { Evidence } = require('../learning/evidence.model');
const { recordEvidence } = require('../learning/evidence.service');
const { resolveActivity } = require('../learning/learningCatalog');
const AppError = require('../../shared/http/AppError');
const { activities, activityById, activityHash, checkAnswers, skillId } = require('./thinking.catalog');

const HELP = ['none', 'hinted', 'solution-seen'];
const strongerHelp = (a, b) => HELP[Math.max(HELP.indexOf(a), HELP.indexOf(b))];

function publicAttempt(attempt) {
  const value = attempt.toObject ? attempt.toObject() : attempt;
  const { user, _id, __v, activityHash: hash, completionHash, ...safe } = value;
  return safe;
}

async function ownerTransaction(userId, operation) {
  await Promise.all([Attempt.init(), Evidence.init()]);
  const topology = await mongoose.connection.db.admin().command({ hello: 1 });
  if (!topology.setName && topology.msg !== 'isdbgrid') throw new AppError(503, 'Saved reasoning attempts need a MongoDB replica set. You can still practise locally.');
  const session = await mongoose.startSession();
  try {
    return await session.withTransaction(async () => {
      const owner = await User.updateOne({ _id: userId }, { $inc: { evidenceWriteVersion: 1 } }, { session });
      if (!owner.matchedCount) throw new AppError(404, 'This account no longer exists.');
      return operation(session);
    });
  } finally {
    await session.endSession();
  }
}

async function owned(userId, attemptId, session) {
  const attempt = await Attempt.findOne({ user: userId, attemptId }).session(session || null);
  if (!attempt) throw new AppError(404, 'This reasoning attempt was not found.');
  return attempt;
}

function currentActivity(attempt) {
  const activity = activityById(attempt.activityId, attempt.contentVersion);
  if (activityHash(activity) !== attempt.activityHash) throw new AppError(409, 'This activity content changed. Your previous attempt is preserved; start the current activity again.');
  return activity;
}

async function startAttempt(userId, input) {
  const activity = activityById(input.activityId, input.contentVersion);
  if (input.mode !== activity.mode && input.mode !== 'guided') throw new AppError(422, 'Use the mode declared for this activity, or choose guided practice.');
  return ownerTransaction(userId, async session => {
    const existing = await Attempt.findOne({ user: userId, attemptId: input.attemptId }).session(session);
    if (existing) {
      if (existing.activityId !== input.activityId || existing.contentVersion !== input.contentVersion || existing.mode !== input.mode) throw new AppError(409, 'This attempt ID already belongs to different work.');
      return publicAttempt(existing);
    }
    // Bound new persistence without silently deleting prior learning history.
    if (await Attempt.countDocuments({ user: userId }).session(session) >= 1000) throw new AppError(422, 'This account has reached the 1,000 saved-attempt limit. Your existing history is safe; continue with local practice.');
    const [prior] = await Attempt.aggregate([
      { $match: { user: new mongoose.Types.ObjectId(String(userId)), activityId: input.activityId } },
      { $group: { _id: null, helpRank: { $max: { $switch: { branches: [
        { case: { $or: [{ $eq: ['$status', 'completed'] }, { $eq: ['$help', 'solution-seen'] }] }, then: 2 },
        { case: { $eq: ['$help', 'hinted'] }, then: 1 },
      ], default: 0 } } } } },
    ]).session(session);
    const [created] = await Attempt.create([{
      ...input, user: userId, activityHash: activityHash(activity),
      priorExposure: prior?.helpRank > 0 ? 'seen-before' : input.priorExposure,
      help: HELP[prior?.helpRank || 0],
    }], { session });
    return publicAttempt(created);
  });
}

async function readAttempt(userId, attemptId) {
  return publicAttempt(await owned(userId, attemptId));
}

async function patchAttempt(userId, attemptId, input) {
  return ownerTransaction(userId, async session => {
    const attempt = await owned(userId, attemptId, session);
    if (attempt.status === 'completed') throw new AppError(409, 'This attempt is already checked. Start a new attempt to practise again.');
    if (attempt.revision !== input.revision) throw new AppError(409, 'This attempt changed in another tab. Reload it before saving.');
    checkAnswers(currentActivity(attempt), input.answers);
    attempt.answers = input.answers;
    attempt.help = strongerHelp(attempt.help, input.help);
    attempt.revision++;
    await attempt.save({ session });
    return publicAttempt(attempt);
  });
}

function normalizedAnswers(activity, answers) {
  return Object.fromEntries(activity.questions.map(question => [question.id,
    question.kind === 'multi' ? [...answers[question.id]].sort() : answers[question.id],
  ]));
}

async function completeAttempt(userId, attemptId, input) {
  return ownerTransaction(userId, async session => {
    const attempt = await owned(userId, attemptId, session);
    const activity = currentActivity(attempt);
    const checks = checkAnswers(activity, input.answers, true);
    const help = strongerHelp(attempt.help, input.help);
    const completionHash = activityHash({ answers: normalizedAnswers(activity, input.answers), help });
    if (attempt.status === 'completed') {
      if (completionHash !== attempt.completionHash) throw new AppError(409, 'This checked attempt already has different answers. Start another attempt.');
      return publicAttempt(attempt);
    }
    if (attempt.revision !== input.revision) throw new AppError(409, 'This attempt changed in another tab. Reload it before checking.');
    const correct = checks.filter(check => check.correct).length;
    const assistance = help !== 'none' ? help
      : attempt.mode === 'guided' ? 'hinted'
        : attempt.priorExposure === 'first-time' ? 'independent' : 'unknown';
    const outcome = correct === checks.length ? 'demonstrated' : correct > 0 ? 'partial' : 'not-demonstrated';
    const registered = resolveActivity({ kind: 'thinking-task', id: activity.id });
    if (!registered) throw new AppError(503, 'This reasoning activity is not registered for saved evidence yet.');
    const now = new Date();
    for (const check of checks) {
      const question = activity.questions.find(item => item.id === check.questionId);
      // A task's supporting skills are not all demonstrated by one numeric
      // answer. Use authored per-question mappings; legacy content gets only
      // its primary declared skill and a question-specific criterion.
      const competencies = question.skills || activity.skills.slice(0, 1);
      for (const competency of competencies) {
        const canonicalSkill = skillId(competency);
        if (!canonicalSkill || !activity.skills.includes(competency)) throw new AppError(503, 'This question has an unmapped reasoning skill.');
        await recordEvidence({ userId, source: 'dsa' }, {
          sourceEventId: `thinking:${activityHash({ attemptId, questionId: check.questionId, competency })}`, attemptId,
          activity: { kind: 'thinking-task', id: activity.id }, activityVersion: registered.version,
          skillId: canonicalSkill, dimension: competency === 'T12' ? 'transfer' : 'reasoning',
          criterionId: `question:${check.questionId}`, rubricVersion: 'thinking-structured-v1',
          method: 'test-checked', assistance, outcome: check.correct ? 'demonstrated' : 'not-demonstrated', occurredAt: now.toISOString(),
        }, { session });
      }
    }
    attempt.answers = input.answers;
    attempt.help = help;
    attempt.status = 'completed';
    attempt.completedAt = now;
    attempt.completionHash = completionHash;
    attempt.revision++;
    attempt.result = {
      correct, total: checks.length, outcome, assistance, checks, evidenceStatus: 'saved',
      note: 'Checks cover these structured responses, not working code or interview readiness. Prior exposure and external help are self-reported.',
    };
    await attempt.save({ session });
    return publicAttempt(attempt);
  });
}

async function progress(userId) {
  const [attempts, totalAttempts] = await Promise.all([
    Attempt.find({ user: userId }).sort({ updatedAt: -1, _id: -1 }).limit(200).lean(),
    Attempt.countDocuments({ user: userId }),
  ]);
  return { attempts: attempts.map(publicAttempt), totalAttempts, historyLimit: 1000,
    note: 'Showing the latest 200 saved attempts. These results are separate from DSA sheet solves and coding verification.' };
}

async function recommendations(userId) {
  const history = await progress(userId);
  const completed = history.attempts.filter(attempt => attempt.status === 'completed');
  const seen = new Set(history.attempts.map(attempt => attempt.activityId));
  const latest = completed[0];
  const catalog = activities();
  const latestActivity = latest && catalog.find(item => item.id === latest.activityId);
  let activity;
  let reason;
  if (!latest || !latestActivity) {
    activity = catalog.find(item => item.mode === 'diagnostic') || catalog[0];
    reason = 'Try a short optional starting check, or choose any topic yourself.';
  } else if (latest.result.correct < latest.result.total) {
    activity = catalog.find(item => item.guideId === latestActivity.guideId && item.mode === 'guided') || latestActivity;
    reason = 'Your latest checked responses missed at least one decision. A guided example can help you inspect that step.';
  } else {
    activity = catalog.find(item => item.guideId === latestActivity.guideId && item.mode !== 'guided' && !seen.has(item.id))
      || catalog.find(item => !seen.has(item.id)) || catalog[0];
    reason = 'Try a different activity next. A correct response to one example does not establish transfer or coding skill.';
  }
  return { recommendations: activity ? [{ activityId: activity.id, title: activity.title, reason, url: `/dsa/practice/${activity.id}` }] : [],
    scheduling: { available: true, requiresActivePlan: true, url: '/my-plan/study?tab=plan', note: 'Review the optional Thinking suggestion in My Plan, then preview and apply it there. The preview checks capacity. No saved plan changes automatically.' } };
}

async function planOffers(userId, plan) {
  if (!await Attempt.exists({ user: userId })) return [];
  const result = await recommendations(userId);
  return result.recommendations.flatMap(recommendation => {
    const activity = activityById(recommendation.activityId);
    const link = recommendation.url;
    if (plan.items.some(item => item.learningKind && item.link === link && !item.doneAt && !item.skipped)) return [];
    return [{ id: `thinking:${activity.id}:v${activity.version}`,
      kind: activity.mode === 'guided' ? 'repair' : activity.mode === 'diagnostic' ? 'foundation' : 'transfer',
      topicId: `thinking:${activity.guideId}`, ref: `thinking:${activity.id}`, link,
      title: `Reason through: ${activity.title}`, minutes: 10,
      objective: `${recommendation.reason} Complete the bounded reasoning activity and explain the decision. About 10 minutes is an estimate. Checked responses and self-reported coding practice stay separate.` }];
  });
}

module.exports = { startAttempt, readAttempt, patchAttempt, completeAttempt, progress, recommendations, planOffers };
