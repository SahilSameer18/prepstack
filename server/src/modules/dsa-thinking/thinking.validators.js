const { z } = require('zod');

const id = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]{7,99}$/);
const answer = z.union([
  z.number().finite().min(-Number.MAX_SAFE_INTEGER).max(Number.MAX_SAFE_INTEGER),
  z.string().min(1).max(100),
  z.array(z.string().min(1).max(100)).max(30),
]);
const answers = z.record(z.string().regex(/^[a-zA-Z0-9_-]{1,100}$/), answer)
  .refine(value => Object.keys(value).length <= 30, 'At most 30 question responses are allowed.');
const help = z.enum(['none', 'hinted', 'solution-seen']);
const revision = z.number().int().min(0).max(100000);

module.exports = {
  idSchema: z.object({ attemptId: id }).strict(),
  startSchema: z.object({
    attemptId: id,
    activityId: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]{1,99}$/),
    contentVersion: z.number().int().min(1).max(100000),
    mode: z.enum(['guided', 'independent', 'transfer', 'diagnostic']),
    priorExposure: z.enum(['first-time', 'seen-before', 'unknown']).default('unknown'),
  }).strict(),
  patchSchema: z.object({ revision, answers: answers.optional(), help: help.optional() }).strict()
    .refine(value => value.answers !== undefined || value.help !== undefined, 'Provide answers or a help update.'),
  updateSchema: z.object({ revision, answers, help }).strict(),
};
