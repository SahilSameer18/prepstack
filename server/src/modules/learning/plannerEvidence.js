const { resolveActivity, skillsForActivity, contentVersion } = require('./learningCatalog');
const { problemIdentity } = require('../sheets/problemIdentity');

// Snapshot of the existing planner key, covered against planGenerator.baseId in tests.
const legacyKey = item => [item.ref, item.link ? problemIdentity(item.link) : item.stepId || '', ...(item.milestoneId ? [item.milestoneId] : [])].join('|');

function activityForItem(item, plan) {
  if (item.type === 'notes' && item.ref?.startsWith('notes:')) return { kind: 'notes-section', id: item.ref.slice(6) };
  if (item.type === 'dsa' && item.link) return { kind: 'problem', id: problemIdentity(item.link) };
  if (item.type === 'roadmap' && plan.roadmapSlug && item.stepId) return { kind: 'roadmap-step', id: `${plan.roadmapSlug}:${item.stepId}` };
  return null;
}

// Read-only migration preview. Missing/ambiguous mappings stay in the original plan.
// Never stamp today's content version onto an old attempt or upgrade `tested` to runner verification.
function previewPlannerEvidence(rawPlan) {
  const plan = rawPlan?.toObject ? rawPlan.toObject() : rawPlan;
  const observations = [];
  const skipped = [];
  const events = new Set();
  for (const attempt of plan.learningAttempts || []) {
    const items = (plan.items || []).filter(item => legacyKey(item) === attempt.key);
    const activity = items.length ? resolveActivity(activityForItem(items[0], plan)) : null;
    const skills = activity ? skillsForActivity(activity) : [];
    const timestamp = new Date(attempt.at);
    if (!plan._id || !activity || skills.length !== 1 || !attempt.at || !Number.isFinite(timestamp.getTime())) {
      skipped.push({ key: attempt.key, reason: 'Missing owner activity identity, unique skill mapping or attempt time; retained in the original plan.' });
      continue;
    }
    const event = contentVersion({ plan: String(plan._id), key: attempt.key, kind: attempt.kind, day: attempt.day, at: timestamp.toISOString() });
    if (events.has(event)) continue;
    events.add(event);
    observations.push({
      sourceEventId: `legacy:${event}`, attemptId: `legacy:${event}`,
      activity: { kind: activity.kind, id: activity.id }, activityVersion: 'legacy-unknown', skillId: skills[0].id,
      dimension: items[0].type === 'notes' ? 'recall' : 'reasoning',
      criterionId: 'legacy-activity-exposure', rubricVersion: 'legacy-adapter-v1',
      method: 'self-reported', assistance: 'unknown', outcome: 'unevaluated', occurredAt: timestamp.toISOString(),
    });
  }
  return { observations, skipped };
}

module.exports = { previewPlannerEvidence, legacyKey };
