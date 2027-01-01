const mongoose = require('mongoose');
const Attempt = require('./thinking.model');
const User = require('../auth/auth.model');
const { Evidence } = require('../learning/evidence.model');
const { recordEvidence } = require('../learning/evidence.service');
const { resolveActivity } = require('../learning/learningCatalog');
const AppError = require('../../shared/http/AppError');
const { activities, activityById, activityHash, checkAnswers, skillId, COMPETENCIES, pathwayFor } = require('./thinking.catalog');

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
    const helpOnly = input.answers === undefined;
    if (!helpOnly && attempt.revision !== input.revision) throw new AppError(409, 'This attempt changed in another tab. Reload it before saving.');
    const help = strongerHelp(attempt.help, input.help || 'none');
    // A delayed exposure update can only increase help; it cannot overwrite
    // another tab's answers or check an attempt.
    if (helpOnly && help === attempt.help) return publicAttempt(attempt);
    if (!helpOnly) {
      checkAnswers(currentActivity(attempt), input.answers);
      attempt.answers = input.answers;
    }
    attempt.help = help;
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

function recommendFromHistory(history, catalog = activities(), pathway = pathwayFor) {
  const seen = new Set(history.map(attempt => attempt.activityId));
  const byId = new Map(catalog.map(activity => [activity.id, activity]));
  const distinct = new Map();
  // Keep the first completion for each published activity, rather than letting
  // repeated feedback-assisted answers manufacture independent observations.
  const ordered = [...history].sort((a, b) => new Date(a.completedAt || a.createdAt) - new Date(b.completedAt || b.createdAt)
    || String(a.attemptId).localeCompare(String(b.attemptId)));
  for (const attempt of ordered) {
    const activity = byId.get(attempt.activityId);
    const key = `${attempt.activityId}@${attempt.contentVersion}`;
    if (attempt.status !== 'completed' || distinct.has(key) || !activity
      || activity.version !== attempt.contentVersion || activityHash(activity) !== attempt.activityHash
      || !Array.isArray(attempt.result?.checks)) continue;
    const checks = attempt.result.checks;
    if (checks.length !== activity.questions.length || new Set(checks.map(check => check.questionId)).size !== checks.length
      || activity.questions.some(question => !checks.some(check => check.questionId === question.id && typeof check.correct === 'boolean'))) continue;
    const observations = new Map();
    for (const question of activity.questions) {
      const correct = checks.find(check => check.questionId === question.id).correct;
      for (const competency of question.skills || activity.skills.slice(0, 1)) {
        if (skillId(competency) && activity.skills.includes(competency)) observations.set(competency, correct && observations.get(competency) !== false);
      }
    }
    distinct.set(key, { activity, attempt, observations, correct: checks.every(check => check.correct) });
  }
  const recent = [...distinct.values()].reverse().slice(0, 40);
  const latest = recent[0];
  const assessed = (activity, competency) => activity.questions.some(question => (question.skills || activity.skills.slice(0, 1)).includes(competency));
  const choose = candidates => candidates.find(activity => !seen.has(activity.id)) || candidates[0];
  const make = (activity, reason, kind, competency, count = 0) => activity ? [{ activityId: activity.id, title: activity.title,
    url: `/dsa/practice/${activity.id}`, reason, kind, skillId: skillId(competency) || null,
    evidence: { distinctActivities: count, assistance: latest?.attempt.result.assistance || 'unknown',
      mode: latest?.attempt.mode || 'unknown', observedHelp: latest?.attempt.help || 'unknown',
      priorExposure: latest?.attempt.priorExposure || 'unknown',
      scope: 'Structured decisions only. Help outside this app and prior exposure are self-reported; this is not an ability or interview-readiness rating.' } }] : [];
  if (!latest) return make(choose(catalog.filter(activity => activity.mode === 'diagnostic')) || choose(catalog),
    'There is not enough current checked work to suggest a specific repair. Try an optional short starting check, or choose a topic yourself.', 'starting-check');

  for (const competency of Object.keys(COMPETENCIES)) {
    const observations = recent.filter(record => record.observations.has(competency)).slice(0, 3);
    if (observations.length < 2 || observations[0].observations.get(competency) || observations[1].observations.get(competency)) continue;
    const authored = (pathway(observations[0].activity).remediation?.[competency] || []).map(id => byId.get(id)).filter(Boolean);
    const candidates = [...authored, ...catalog.filter(activity => activity.mode === 'guided' && assessed(activity, competency))];
    return make(choose(candidates), `Two different recent activities missed a checked step. Practise this skill: ${COMPETENCIES[competency][1].toLowerCase()}. Use the guided example to inspect that step; this does not establish a lasting weakness.`, 'guided-repair', competency, 2);
  }

  const family = pathway(latest.activity).family || latest.activity.guideId;
  const related = catalog.filter(activity => (pathway(activity).family || activity.guideId) === family);
  if (!latest.correct) {
    const competency = [...latest.observations].find(([, correct]) => !correct)?.[0];
    const activity = choose(related.filter(item => item.mode === 'guided' && assessed(item, competency)))
      || choose(catalog.filter(item => item.mode === 'guided' && assessed(item, competency)));
    return make(activity, 'One activity missed a checked decision. Review that step or try another example; one result is not evidence of a recurring gap.', 'review-one-decision', competency, 1);
  }

  const followups = (pathway(latest.activity).followups || []).map(id => byId.get(id)).filter(Boolean);
  const unseen = [...followups, ...related].find(activity => !seen.has(activity.id) && ['independent', 'transfer'].includes(activity.mode));
  if (unseen) return make(unseen,
    latest.attempt.result.assistance === 'independent'
      ? 'Try an unseen related problem with changed conditions. One correct activity does not establish transfer or coding skill.'
      : 'The checked example was correct with guidance or uncertain prior exposure. Try an unseen related problem using your own approach next.', 'own-approach', null, 1);
  // A diagnostic is a small sample, not a gate or a broad skill rating. Do not
  // chain diagnostic forms just because another form remains unseen.
  const next = choose(related.filter(activity => activity.mode === 'guided' && !seen.has(activity.id)))
    || choose(catalog.filter(activity => activity.mode === 'guided' && !seen.has(activity.id)));
  return make(next, latest.activity.mode === 'diagnostic'
    ? 'This short check sampled only a few decisions. Choose a learning example next; it does not establish broad readiness.'
    : 'No unseen own-approach activity is available for this family yet. Explore another guided example or choose your next topic.', 'explore', null, 1);
}

async function recommendations(userId) {
  // The account has a hard 1,000-attempt bound. Include older first completions
  // and exposures so recent repeated attempts cannot erase their provenance.
  const history = await Attempt.find({ user: userId }).sort({ createdAt: 1, _id: 1 }).limit(1000).lean();
  return { recommendations: recommendFromHistory(history),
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

module.exports = { startAttempt, readAttempt, patchAttempt, completeAttempt, progress, recommendations, planOffers, recommendFromHistory };
